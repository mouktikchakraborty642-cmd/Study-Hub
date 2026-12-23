/**
 * Study Hub - Application Logic
 * Interactive STEM learning platform with LaTeX rendering, note filtering,
 * full reader modal, quiz center, formula sheet, custom note creator, and bookmarks.
 */

// =========================================================================
// Application State
// =========================================================================
const AppState = {
  notes: [],
  bookmarks: new Set(),
  activeSubject: "all",
  activeDifficulty: "all",
  activeSort: "recommended",
  searchQuery: "",
  activeNote: null,
  speechSynth: window.speechSynthesis || null,
  speechUtterance: null,
  isSpeaking: false,
  quiz: {
    subject: "all",
    questions: [],
    currentIndex: 0,
    score: 0,
    answered: false
  },
  activeCheatSubject: "mathematics"
};

// =========================================================================
// Storage Helpers
// =========================================================================
const STORAGE_KEYS = {
  THEME: "study_hub_theme",
  CUSTOM_NOTES: "study_hub_custom_notes",
  BOOKMARKS: "study_hub_bookmarks"
};

function loadStorageData() {
  try {
    const savedBookmarks = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
    if (savedBookmarks) {
      AppState.bookmarks = new Set(JSON.parse(savedBookmarks));
    }

    const savedCustomNotes = localStorage.getItem(STORAGE_KEYS.CUSTOM_NOTES);
    const customNotes = savedCustomNotes ? JSON.parse(savedCustomNotes) : [];

    // Combine built-in notes with user custom notes
    AppState.notes = [...DEFAULT_NOTES, ...customNotes];
  } catch (err) {
    console.error("Failed to load local storage:", err);
    AppState.notes = [...DEFAULT_NOTES];
  }
}

function saveCustomNotes(customNotes) {
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_NOTES, JSON.stringify(customNotes));
  } catch (err) {
    console.error("Failed to save custom notes:", err);
  }
}

function saveBookmarks() {
  try {
    localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(Array.from(AppState.bookmarks)));
  } catch (err) {
    console.error("Failed to save bookmarks:", err);
  }
}

// =========================================================================
// KaTeX Math Rendering Helper
// =========================================================================
function safeRenderMath(container) {
  if (!container) return;

  if (window.renderMathInElement) {
    try {
      window.renderMathInElement(container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false
      });
      return;
    } catch (e) {
      console.warn("Auto-render math error:", e);
    }
  }
}

function renderLatexToElement(latexString, targetElement, displayMode = true) {
  if (!targetElement) return;
  if (window.katex) {
    try {
      window.katex.render(latexString, targetElement, {
        throwOnError: false,
        displayMode: displayMode
      });
      return;
    } catch (e) {
      targetElement.textContent = latexString;
    }
  } else {
    targetElement.textContent = latexString;
  }
}

// =========================================================================
// Toast Notifications
// =========================================================================
function showToast(message, icon = "✨") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
  }, 3200);
}

// =========================================================================
// Theme Management
// =========================================================================
function initTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  const themeBtn = document.getElementById("themeToggleBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", nextTheme);
      localStorage.setItem(STORAGE_KEYS.THEME, nextTheme);
      updateThemeIcon(nextTheme);
      showToast(`Theme changed to ${nextTheme} mode`, nextTheme === "dark" ? "🌙" : "☀️");
    });
  }
}

function updateThemeIcon(theme) {
  const icon = document.getElementById("themeIcon");
  if (icon) {
    icon.textContent = theme === "dark" ? "☀️" : "🌙";
  }
}

// =========================================================================
// Catalog Rendering & Filtering
// =========================================================================
function getFilteredNotes() {
  let filtered = [...AppState.notes];

  // Subject filter
  if (AppState.activeSubject !== "all") {
    filtered = filtered.filter(n => n.subject.toLowerCase() === AppState.activeSubject.toLowerCase());
  }

  // Difficulty filter
  if (AppState.activeDifficulty !== "all") {
    filtered = filtered.filter(n => n.difficulty.toLowerCase().includes(AppState.activeDifficulty.toLowerCase()));
  }

  // Search query filter
  if (AppState.searchQuery.trim() !== "") {
    const q = AppState.searchQuery.toLowerCase().trim();
    filtered = filtered.filter(n => {
      const inTitle = n.title.toLowerCase().includes(q);
      const inSubtitle = n.subtitle ? n.subtitle.toLowerCase().includes(q) : false;
      const inTags = n.tags ? n.tags.some(t => t.toLowerCase().includes(q)) : false;
      const inTakeaways = n.takeaways ? n.takeaways.some(t => t.toLowerCase().includes(q)) : false;
      return inTitle || inSubtitle || inTags || inTakeaways;
    });
  }

  // Sorting
  if (AppState.activeSort === "readTime") {
    filtered.sort((a, b) => {
      const aTime = parseInt(a.readTime, 10) || 0;
      const bTime = parseInt(b.readTime, 10) || 0;
      return aTime - bTime;
    });
  } else if (AppState.activeSort === "title") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  return filtered;
}

function renderCatalog() {
  const notesGrid = document.getElementById("notesGrid");
  const resultsCount = document.getElementById("resultsCount");
  const heading = document.getElementById("catalogHeading");
  const totalNotesStat = document.getElementById("totalNotesStat");

  if (totalNotesStat) {
    totalNotesStat.textContent = `${AppState.notes.length} Modules`;
  }

  if (!notesGrid) return;

  const notesToDisplay = getFilteredNotes();

  // Update counts and headers
  const subjectName = AppState.activeSubject === "all"
    ? "All Study Modules"
    : `${AppState.activeSubject.charAt(0).toUpperCase() + AppState.activeSubject.slice(1)} Modules`;

  if (heading) {
    heading.textContent = subjectName;
  }

  if (resultsCount) {
    resultsCount.textContent = `Showing ${notesToDisplay.length} of ${AppState.notes.length} notes`;
  }

  if (notesToDisplay.length === 0) {
    notesGrid.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <h3 style="font-family: 'Outfit', sans-serif; font-size: 1.3rem; margin-bottom: 0.5rem;">No Notes Found</h3>
        <p style="color: var(--text-muted); max-width: 420px; margin: 0 auto 1.5rem;">
          No study modules matched your current filter or search criteria. Try adjusting your search term or subject filter.
        </p>
        <button class="btn btn-outline" id="btnResetFilters">
          <span>🔄</span> Reset All Filters
        </button>
      </div>
    `;

    const resetBtn = document.getElementById("btnResetFilters");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        AppState.activeSubject = "all";
        AppState.activeDifficulty = "all";
        AppState.searchQuery = "";
        const searchInput = document.getElementById("globalSearchInput");
        if (searchInput) searchInput.value = "";
        const diffSelect = document.getElementById("difficultyFilter");
        if (diffSelect) diffSelect.value = "all";
        updateActiveTabUI();
        renderCatalog();
      });
    }
    return;
  }

  // Render cards
  notesGrid.innerHTML = notesToDisplay.map(note => {
    const isBookmarked = AppState.bookmarks.has(note.id);
    const isCustom = note.id.startsWith("user-note-");

    const subjectClass = note.subject.toLowerCase() === "mathematics" ? "math"
      : note.subject.toLowerCase() === "physics" ? "physics"
        : note.subject.toLowerCase() === "chemistry" ? "chemistry"
          : "biology";

    const subjectIcon = note.subject.toLowerCase() === "mathematics" ? "📐"
      : note.subject.toLowerCase() === "physics" ? "⚡"
        : note.subject.toLowerCase() === "chemistry" ? "🧪"
          : "🧬";

    const tagsHtml = (note.tags || []).slice(0, 3)
      .map(tag => `<span class="tag-pill">${escapeHtml(tag)}</span>`).join("");

    return `
      <article class="note-card" data-note-id="${note.id}" data-subject="${note.subject}">
        <div>
          <div class="note-card-header">
            <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
              <span class="subject-badge ${subjectClass}">
                ${subjectIcon} ${escapeHtml(note.subject)}
              </span>
              ${isCustom ? `<span class="user-badge">Custom</span>` : ""}
            </div>
            
            <div class="header-action-group">
              ${isCustom ? `
                <button class="delete-note-btn" title="Delete custom note" data-delete-id="${note.id}" onclick="event.stopPropagation(); deleteCustomNote('${note.id}')">
                  🗑️
                </button>
              ` : ""}
              <button class="bookmark-toggle-btn ${isBookmarked ? 'bookmarked' : ''}" 
                title="${isBookmarked ? 'Remove from saved' : 'Save note'}" 
                data-bookmark-id="${note.id}" 
                onclick="event.stopPropagation(); toggleBookmark('${note.id}')">
                ${isBookmarked ? '★' : '☆'}
              </button>
            </div>
          </div>

          <h3 class="note-card-title">${escapeHtml(note.title)}</h3>
          <p class="note-card-subtitle">${escapeHtml(note.subtitle || '')}</p>

          ${note.featuredFormula ? `
            <div class="note-formula-preview" data-latex="${escapeHtml(note.featuredFormula.latex)}">
              <div style="font-size: 0.72rem; color: var(--text-muted); margin-bottom: 0.2rem;">${escapeHtml(note.featuredFormula.label)}</div>
              <div class="card-formula-math">${escapeHtml(note.featuredFormula.latex)}</div>
            </div>
          ` : ""}

          <div class="note-tags">
            ${tagsHtml}
          </div>
        </div>

        <div class="note-card-footer">
          <div class="read-time">
            <span>⏱️</span>
            <span>${escapeHtml(note.readTime || '10 min read')}</span>
          </div>
          <div class="btn-read-note">
            <span>Open Study Guide</span>
            <span>→</span>
          </div>
        </div>
      </article>
    `;
  }).join("");

  // Attach card click handlers to open reader modal
  notesGrid.querySelectorAll(".note-card").forEach(card => {
    card.addEventListener("click", () => {
      const noteId = card.getAttribute("data-note-id");
      openNoteReader(noteId);
    });
  });

  // Render Math formulas in the cards
  notesGrid.querySelectorAll(".note-formula-preview").forEach(box => {
    const mathEl = box.querySelector(".card-formula-math");
    const latex = box.getAttribute("data-latex");
    if (mathEl && latex) {
      renderLatexToElement(latex, mathEl, true);
    }
  });

  updateBookmarkBadgeCount();
}

function updateActiveTabUI() {
  document.querySelectorAll("#subjectTabContainer .tab-btn").forEach(btn => {
    const s = btn.getAttribute("data-subject");
    if (s === AppState.activeSubject) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

// =========================================================================
// Note Reader Modal
// =========================================================================
function openNoteReader(noteId) {
  const note = AppState.notes.find(n => n.id === noteId);
  if (!note) return;

  AppState.activeNote = note;

  const overlay = document.getElementById("readerOverlay");
  const readerBadge = document.getElementById("readerBadge");
  const readerReadTime = document.getElementById("readerReadTime");
  const readerTitle = document.getElementById("readerTitle");
  const readerSubtitle = document.getElementById("readerSubtitle");
  const readerAuthor = document.getElementById("readerAuthor");
  const readerUpdated = document.getElementById("readerUpdated");
  const readerDifficulty = document.getElementById("readerDifficulty");
  const readerCalloutBox = document.getElementById("readerCalloutBox");
  const readerKeyTakeaways = document.getElementById("readerKeyTakeaways");
  const readerFormulasGrid = document.getElementById("readerFormulasGrid");
  const readerContentBlocks = document.getElementById("readerContentBlocks");
  const readerFlashcardsGrid = document.getElementById("readerFlashcardsGrid");
  const modalBookmarkIcon = document.getElementById("modalBookmarkIcon");
  const modalBookmarkText = document.getElementById("modalBookmarkText");

  // Subject class & icon
  const subjectClass = note.subject.toLowerCase() === "mathematics" ? "math"
    : note.subject.toLowerCase() === "physics" ? "physics"
      : note.subject.toLowerCase() === "chemistry" ? "chemistry"
        : "biology";

  const subjectIcon = note.subject.toLowerCase() === "mathematics" ? "📐"
    : note.subject.toLowerCase() === "physics" ? "⚡"
      : note.subject.toLowerCase() === "chemistry" ? "🧪"
        : "🧬";

  // Badges & Meta
  if (readerBadge) {
    readerBadge.className = `subject-badge ${subjectClass}`;
    readerBadge.innerHTML = `${subjectIcon} ${escapeHtml(note.subject)}`;
  }
  if (readerReadTime) readerReadTime.textContent = `⏱️ ${note.readTime || '10 min read'}`;
  if (readerTitle) readerTitle.textContent = note.title;
  if (readerSubtitle) readerSubtitle.textContent = note.subtitle || '';
  if (readerAuthor) readerAuthor.textContent = `👤 ${note.author || 'Study Hub Faculty'}`;
  if (readerUpdated) readerUpdated.textContent = `📅 Revised: ${note.lastUpdated || '2026'}`;
  if (readerDifficulty) readerDifficulty.textContent = `🎓 ${note.difficulty || 'All Levels'}`;

  // Callout Box (Takeaways)
  if (readerCalloutBox) {
    readerCalloutBox.className = `callout-box ${subjectClass}`;
  }
  if (readerKeyTakeaways) {
    if (note.takeaways && note.takeaways.length > 0) {
      readerKeyTakeaways.innerHTML = note.takeaways.map(t => `<li>${escapeHtml(t)}</li>`).join("");
      readerCalloutBox.style.display = "block";
    } else {
      readerCalloutBox.style.display = "none";
    }
  }

  // High-Yield Formulas Section
  const formulasSection = document.getElementById("readerFormulasSection");
  if (readerFormulasGrid && formulasSection) {
    if (note.formulas && note.formulas.length > 0) {
      formulasSection.style.display = "block";
      readerFormulasGrid.innerHTML = note.formulas.map((f, idx) => `
        <div class="formula-card">
          <div class="formula-label">
            <span>${escapeHtml(f.label)}</span>
            <button class="formula-copy-btn" title="Copy LaTeX Formula" onclick="copyFormulaToClipboard('${escapeJsString(f.latex)}')">
              📋 Copy
            </button>
          </div>
          <div class="formula-math" id="formula-render-${idx}">${escapeHtml(f.latex)}</div>
          ${f.explanation ? `<div style="font-size: 0.8rem; color: var(--text-muted);">${escapeHtml(f.explanation)}</div>` : ''}
        </div>
      `).join("");

      // Render each KaTeX formula
      note.formulas.forEach((f, idx) => {
        const el = document.getElementById(`formula-render-${idx}`);
        if (el) renderLatexToElement(f.latex, el, true);
      });
    } else {
      formulasSection.style.display = "none";
    }
  }

  // Detailed Concept Explanation Blocks
  if (readerContentBlocks) {
    if (note.sections && note.sections.length > 0) {
      readerContentBlocks.innerHTML = note.sections.map(sec => `
        <div class="reader-content-block">
          <h3>${escapeHtml(sec.title)}</h3>
          <p>${escapeHtml(sec.content)}</p>
        </div>
      `).join("");
    } else {
      readerContentBlocks.innerHTML = `
        <div class="reader-content-block">
          <h3>Overview & Concepts</h3>
          <p>${escapeHtml(note.content || 'Detailed notes content will be updated soon.')}</p>
        </div>
      `;
    }
    // Render any math inside sections
    safeRenderMath(readerContentBlocks);
  }

  // Self-Test Flashcards
  if (readerFlashcardsGrid) {
    if (note.flashcards && note.flashcards.length > 0) {
      readerFlashcardsGrid.innerHTML = note.flashcards.map(fc => `
        <div class="flashcard" onclick="this.classList.toggle('revealed')">
          <div>
            <div style="font-size: 0.72rem; color: var(--accent-primary); font-weight: 700; text-transform: uppercase; margin-bottom: 0.4rem;">
              Recall Question
            </div>
            <div class="flashcard-q">${escapeHtml(fc.question)}</div>
          </div>
          <div>
            <div class="flashcard-a">${escapeHtml(fc.answer)}</div>
            <div class="flashcard-hint">${fc.hint ? `💡 Hint: ${escapeHtml(fc.hint)} · ` : ''}Click to reveal answer</div>
          </div>
        </div>
      `).join("");
      safeRenderMath(readerFlashcardsGrid);
    } else {
      readerFlashcardsGrid.innerHTML = `
        <p style="color: var(--text-muted); font-size: 0.9rem;">
          No flashcards registered for this module yet.
        </p>
      `;
    }
  }

  // Update Bookmark button inside reader
  const isBookmarked = AppState.bookmarks.has(note.id);
  if (modalBookmarkIcon) modalBookmarkIcon.textContent = isBookmarked ? "★" : "🔖";
  if (modalBookmarkText) modalBookmarkText.textContent = isBookmarked ? "Saved" : "Save";

  // Update URL hash for deep linking
  try {
    history.replaceState(null, null, `#note-${note.id}`);
  } catch (e) { }

  // Open modal
  if (overlay) {
    overlay.classList.add("active");
    const readerBody = document.getElementById("readerBody");
    if (readerBody) readerBody.scrollTop = 0;
  }
}

function closeNoteReader() {
  const overlay = document.getElementById("readerOverlay");
  if (overlay) overlay.classList.remove("active");
  AppState.activeNote = null;
  stopSpeechNarration();

  // Clear hash without reload
  try {
    history.replaceState(null, null, window.location.pathname);
  } catch (e) { }
}

function copyFormulaToClipboard(latex) {
  navigator.clipboard.writeText(latex).then(() => {
    showToast("Formula LaTeX copied to clipboard!", "📋");
  }).catch(() => {
    showToast("Failed to copy formula", "⚠️");
  });
}

// =========================================================================
// Speech Narration (Text to Speech)
// =========================================================================
function toggleSpeechNarration() {
  if (!AppState.speechSynth) {
    showToast("Speech synthesis is not supported in this browser.", "⚠️");
    return;
  }

  if (AppState.isSpeaking) {
    stopSpeechNarration();
    return;
  }

  if (!AppState.activeNote) return;

  const note = AppState.activeNote;
  let textToSpeak = `${note.title}. ${note.subtitle || ''}. Key takeaways: `;
  if (note.takeaways && note.takeaways.length > 0) {
    textToSpeak += note.takeaways.join(". ");
  }

  AppState.speechUtterance = new SpeechSynthesisUtterance(textToSpeak);
  AppState.speechUtterance.rate = 1.0;
  AppState.speechUtterance.pitch = 1.0;

  const narrateBtn = document.getElementById("btnNarrateNote");
  const narrateText = document.getElementById("narrateText");

  AppState.speechUtterance.onstart = () => {
    AppState.isSpeaking = true;
    if (narrateBtn) narrateBtn.classList.add("audio-active");
    if (narrateText) narrateText.textContent = "Pause";
    showToast("Playing audio summary...", "🔊");
  };

  AppState.speechUtterance.onend = () => {
    stopSpeechNarration();
  };

  AppState.speechUtterance.onerror = () => {
    stopSpeechNarration();
  };

  AppState.speechSynth.speak(AppState.speechUtterance);
}

function stopSpeechNarration() {
  if (AppState.speechSynth) {
    AppState.speechSynth.cancel();
  }
  AppState.isSpeaking = false;
  const narrateBtn = document.getElementById("btnNarrateNote");
  const narrateText = document.getElementById("narrateText");
  if (narrateBtn) narrateBtn.classList.remove("audio-active");
  if (narrateText) narrateText.textContent = "Listen";
}

// =========================================================================
// Markdown Export
// =========================================================================
function exportNoteToMarkdown() {
  if (!AppState.activeNote) return;
  const note = AppState.activeNote;

  let md = `# ${note.title}\n\n`;
  md += `> ${note.subtitle || ''}\n\n`;
  md += `- **Subject**: ${note.subject}\n`;
  md += `- **Level**: ${note.difficulty}\n`;
  md += `- **Estimated Read Time**: ${note.readTime}\n`;
  md += `- **Author**: ${note.author}\n\n`;

  if (note.takeaways && note.takeaways.length > 0) {
    md += `## Key Takeaways\n\n`;
    note.takeaways.forEach(t => {
      md += `- ${t}\n`;
    });
    md += `\n`;
  }

  if (note.formulas && note.formulas.length > 0) {
    md += `## High-Yield Formulas\n\n`;
    note.formulas.forEach(f => {
      md += `### ${f.label}\n`;
      md += `$$\n${f.latex}\n$$\n`;
      if (f.explanation) md += `*${f.explanation}*\n\n`;
    });
  }

  if (note.sections && note.sections.length > 0) {
    md += `## Detailed Concept Breakdown\n\n`;
    note.sections.forEach(s => {
      md += `### ${s.title}\n\n${s.content}\n\n`;
    });
  }

  if (note.flashcards && note.flashcards.length > 0) {
    md += `## Active Recall Questions\n\n`;
    note.flashcards.forEach((fc, i) => {
      md += `**Q${i + 1}: ${fc.question}**\n\n`;
      md += `*Answer*: ${fc.answer}\n\n`;
    });
  }

  // Create download blob
  const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${note.id}.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast(`Exported "${note.title}" as Markdown!`, "📥");
}

// =========================================================================
// Bookmarks System
// =========================================================================
function toggleBookmark(noteId) {
  if (AppState.bookmarks.has(noteId)) {
    AppState.bookmarks.delete(noteId);
    showToast("Removed from saved bookmarks", "🔖");
  } else {
    AppState.bookmarks.add(noteId);
    showToast("Saved to your study collection!", "⭐");
  }

  saveBookmarks();
  renderCatalog();
  renderBookmarksDrawer();

  // If reader is open for this note, update its modal button
  if (AppState.activeNote && AppState.activeNote.id === noteId) {
    const isBookmarked = AppState.bookmarks.has(noteId);
    const modalBookmarkIcon = document.getElementById("modalBookmarkIcon");
    const modalBookmarkText = document.getElementById("modalBookmarkText");
    if (modalBookmarkIcon) modalBookmarkIcon.textContent = isBookmarked ? "★" : "🔖";
    if (modalBookmarkText) modalBookmarkText.textContent = isBookmarked ? "Saved" : "Save";
  }
}

function updateBookmarkBadgeCount() {
  const countEl = document.getElementById("bookmarkCount");
  if (countEl) {
    countEl.textContent = AppState.bookmarks.size;
  }
}

function renderBookmarksDrawer() {
  const list = document.getElementById("bookmarksList");
  if (!list) return;

  const bookmarkedNotes = AppState.notes.filter(n => AppState.bookmarks.has(n.id));

  if (bookmarkedNotes.length === 0) {
    list.innerHTML = `
      <div style="text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
        <div style="font-size: 2.5rem; margin-bottom: 0.75rem;">🔖</div>
        <p style="font-weight: 600; margin-bottom: 0.25rem;">No saved notes yet</p>
        <p style="font-size: 0.82rem;">Click the star icon on any note card to save it for quick access.</p>
      </div>
    `;
    return;
  }

  list.innerHTML = bookmarkedNotes.map(n => `
    <div class="bookmark-item" onclick="openNoteReader('${n.id}'); closeBookmarksDrawer();">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem;">
        <span class="bookmark-item-title">${escapeHtml(n.title)}</span>
        <button class="btn-icon" style="width: 28px; height: 28px; font-size: 0.8rem;" 
          title="Remove bookmark" 
          onclick="event.stopPropagation(); toggleBookmark('${n.id}')">
          ✕
        </button>
      </div>
      <div class="bookmark-item-meta">
        <span style="text-transform: capitalize; color: var(--accent-primary); font-weight: 600;">${escapeHtml(n.subject)}</span>
        <span>⏱️ ${escapeHtml(n.readTime || '10 min')}</span>
      </div>
    </div>
  `).join("");
}

function openBookmarksDrawer() {
  renderBookmarksDrawer();
  const overlay = document.getElementById("drawerOverlay");
  if (overlay) overlay.classList.add("active");
}

function closeBookmarksDrawer() {
  const overlay = document.getElementById("drawerOverlay");
  if (overlay) overlay.classList.remove("active");
}

// =========================================================================
// Note Creator & Live LaTeX Preview
// =========================================================================
function initNoteCreator() {
  const form = document.getElementById("createNoteForm");
  const formulaInput = document.getElementById("createFormulaLatex");
  const previewBox = document.getElementById("liveFormulaPreview");

  if (formulaInput && previewBox) {
    formulaInput.addEventListener("input", () => {
      const val = formulaInput.value.trim();
      if (!val) {
        previewBox.textContent = "Formula preview will appear here...";
        return;
      }
      renderLatexToElement(val, previewBox, true);
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const subject = document.getElementById("createSubject").value;
      const difficulty = document.getElementById("createDifficulty").value;
      const title = document.getElementById("createTitle").value.trim();
      const subtitle = document.getElementById("createSubtitle").value.trim();
      const tagsStr = document.getElementById("createTags").value.trim();
      const readTime = document.getElementById("createReadTime").value.trim() || "10 min read";
      const formulaLabel = document.getElementById("createFormulaLabel").value.trim() || "Core Formula";
      const formulaLatex = document.getElementById("createFormulaLatex").value.trim();
      const takeawaysStr = document.getElementById("createTakeaways").value.trim();
      const content = document.getElementById("createContent").value.trim();

      if (!title) {
        showToast("Please provide a note title", "⚠️");
        return;
      }

      const tags = tagsStr ? tagsStr.split(",").map(t => t.trim()).filter(Boolean) : [subject];
      const takeaways = takeawaysStr ? takeawaysStr.split("\n").map(t => t.trim()).filter(Boolean) : [];

      const newNote = {
        id: `user-note-${Date.now()}`,
        subject: subject,
        difficulty: difficulty,
        title: title,
        subtitle: subtitle,
        readTime: readTime,
        author: "You (Custom Note)",
        lastUpdated: new Date().toISOString().split("T")[0],
        tags: tags,
        featuredFormula: formulaLatex ? { label: formulaLabel, latex: formulaLatex } : null,
        takeaways: takeaways,
        formulas: formulaLatex ? [{ label: formulaLabel, latex: formulaLatex, explanation: "Custom entered formula." }] : [],
        sections: [
          {
            title: "Concept Overview & Detailed Notes",
            content: content || "Custom note created by user."
          }
        ],
        flashcards: []
      };

      // Save to custom notes in local storage
      const savedCustomNotes = localStorage.getItem(STORAGE_KEYS.CUSTOM_NOTES);
      const customNotes = savedCustomNotes ? JSON.parse(savedCustomNotes) : [];
      customNotes.unshift(newNote);
      saveCustomNotes(customNotes);

      // Add to running state
      AppState.notes.unshift(newNote);

      form.reset();
      if (previewBox) previewBox.textContent = "Formula preview will appear here...";

      closeCreatorModal();
      renderCatalog();
      showToast(`Published "${title}" to your library!`, "🎉");

      // Open new note directly in reader
      openNoteReader(newNote.id);
    });
  }
}

function deleteCustomNote(noteId) {
  if (!confirm("Are you sure you want to delete this custom note?")) return;

  const savedCustomNotes = localStorage.getItem(STORAGE_KEYS.CUSTOM_NOTES);
  if (savedCustomNotes) {
    const customNotes = JSON.parse(savedCustomNotes).filter(n => n.id !== noteId);
    saveCustomNotes(customNotes);
  }

  AppState.notes = AppState.notes.filter(n => n.id !== noteId);
  AppState.bookmarks.delete(noteId);
  saveBookmarks();

  renderCatalog();
  showToast("Custom note deleted.", "🗑️");
}

function openCreatorModal() {
  const overlay = document.getElementById("creatorOverlay");
  if (overlay) overlay.classList.add("active");
}

function closeCreatorModal() {
  const overlay = document.getElementById("creatorOverlay");
  if (overlay) overlay.classList.remove("active");
}

// =========================================================================
// Practice Quiz Center
// =========================================================================
function openQuizModal() {
  const overlay = document.getElementById("quizOverlay");
  if (overlay) overlay.classList.add("active");
  resetQuiz("all");
}

function closeQuizModal() {
  const overlay = document.getElementById("quizOverlay");
  if (overlay) overlay.classList.remove("active");
}

function resetQuiz(subject = "all") {
  AppState.quiz.subject = subject;
  AppState.quiz.questions = subject === "all"
    ? [...QUIZ_QUESTIONS]
    : QUIZ_QUESTIONS.filter(q => q.subject.toLowerCase() === subject.toLowerCase());

  // Shuffle questions
  AppState.quiz.questions.sort(() => Math.random() - 0.5);
  AppState.quiz.currentIndex = 0;
  AppState.quiz.score = 0;
  AppState.quiz.answered = false;

  // Update tabs UI
  document.querySelectorAll("#quizSubjectTabs .cheat-tab-btn").forEach(btn => {
    if (btn.getAttribute("data-quiz-subject") === subject) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  const screen = document.getElementById("quizCompletedScreen");
  const card = document.getElementById("quizCard");
  if (screen) screen.style.display = "none";
  if (card) card.style.display = "flex";

  renderCurrentQuizQuestion();
}

function renderCurrentQuizQuestion() {
  const qList = AppState.quiz.questions;
  const idx = AppState.quiz.currentIndex;

  const qCounter = document.getElementById("quizQuestionCounter");
  const sCounter = document.getElementById("quizScoreCounter");
  const progressFill = document.getElementById("quizProgressFill");
  const badge = document.getElementById("quizSubjectBadge");
  const qText = document.getElementById("quizQuestionText");
  const aText = document.getElementById("quizAnswerText");
  const aReveal = document.getElementById("quizAnswerReveal");
  const btnReveal = document.getElementById("btnRevealAnswer");
  const evalBtns = document.getElementById("quizEvaluationButtons");

  if (idx >= qList.length) {
    showQuizCompletionScreen();
    return;
  }

  const currentQ = qList[idx];
  AppState.quiz.answered = false;

  if (qCounter) qCounter.textContent = `Question ${idx + 1} of ${qList.length}`;
  if (sCounter) sCounter.textContent = `Score: ${AppState.quiz.score} / ${idx}`;
  if (progressFill) {
    const pct = ((idx) / qList.length) * 100;
    progressFill.style.width = `${pct}%`;
  }

  if (badge) badge.textContent = currentQ.subjectBadge || currentQ.subject;
  if (qText) {
    qText.textContent = currentQ.question;
    safeRenderMath(qText);
  }
  if (aText) {
    aText.textContent = currentQ.answer;
    safeRenderMath(aText);
  }

  if (aReveal) aReveal.classList.remove("active");
  if (btnReveal) btnReveal.style.display = "inline-flex";
  if (evalBtns) evalBtns.style.display = "none";
}

function revealQuizAnswer() {
  const aReveal = document.getElementById("quizAnswerReveal");
  const btnReveal = document.getElementById("btnRevealAnswer");
  const evalBtns = document.getElementById("quizEvaluationButtons");

  if (aReveal) aReveal.classList.add("active");
  if (btnReveal) btnReveal.style.display = "none";
  if (evalBtns) evalBtns.style.display = "inline-flex";
}

function evaluateQuizAnswer(gotItRight) {
  if (gotItRight) {
    AppState.quiz.score++;
    showToast("+1 Point!", "🎯");
  }

  AppState.quiz.currentIndex++;
  renderCurrentQuizQuestion();
}

function showQuizCompletionScreen() {
  const card = document.getElementById("quizCard");
  const screen = document.getElementById("quizCompletedScreen");
  const scoreBadge = document.getElementById("quizFinalScoreBadge");
  const progressFill = document.getElementById("quizProgressFill");

  if (progressFill) progressFill.style.width = "100%";
  if (card) card.style.display = "none";
  if (screen) screen.style.display = "block";

  const total = AppState.quiz.questions.length;
  const score = AppState.quiz.score;
  const pct = total > 0 ? Math.round((score / total) * 100) : 100;

  if (scoreBadge) {
    scoreBadge.textContent = `Score: ${score} / ${total} (${pct}%)`;
  }
}

// =========================================================================
// Formula Cheat Sheet
// =========================================================================
function openCheatSheetModal(subject = "mathematics") {
  const overlay = document.getElementById("cheatOverlay");
  if (overlay) overlay.classList.add("active");
  renderCheatSheet(subject);
}

function closeCheatSheetModal() {
  const overlay = document.getElementById("cheatOverlay");
  if (overlay) overlay.classList.remove("active");
}

function renderCheatSheet(subject) {
  AppState.activeCheatSubject = subject;

  document.querySelectorAll("#cheatTabs .cheat-tab-btn").forEach(btn => {
    if (btn.getAttribute("data-cheat-subject") === subject) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  const tbody = document.getElementById("cheatTableBody");
  if (!tbody) return;

  const formulas = FORMULA_CHEAT_SHEET[subject] || [];

  tbody.innerHTML = formulas.map((f, idx) => `
    <tr>
      <td>
        <strong style="display: block; font-size: 0.95rem;">${escapeHtml(f.name)}</strong>
        <span style="font-size: 0.78rem; color: var(--text-muted);">${escapeHtml(f.note || '')}</span>
      </td>
      <td class="cheat-math" id="cheat-row-math-${idx}">
        ${escapeHtml(f.formula)}
      </td>
    </tr>
  `).join("");

  // Typeset formulas
  formulas.forEach((f, idx) => {
    const el = document.getElementById(`cheat-row-math-${idx}`);
    if (el) renderLatexToElement(f.formula, el, true);
  });
}

// =========================================================================
// Utilities & Security Escaping
// =========================================================================
function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeJsString(str) {
  if (str === null || str === undefined) return "";
  return String(str).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, '\\"');
}

// =========================================================================
// Initialization & Event Binding
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Load data & theme
  loadStorageData();
  initTheme();
  initNoteCreator();
  renderCatalog();

  // Brand click resets to home
  const brand = document.getElementById("brandHome");
  if (brand) {
    brand.addEventListener("click", () => {
      AppState.activeSubject = "all";
      AppState.activeDifficulty = "all";
      AppState.searchQuery = "";
      const searchInput = document.getElementById("globalSearchInput");
      if (searchInput) searchInput.value = "";
      updateActiveTabUI();
      renderCatalog();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Global search input
  const searchInput = document.getElementById("globalSearchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      AppState.searchQuery = e.target.value;
      renderCatalog();
    });
  }

  // Subject tabs toolbar
  document.querySelectorAll("#subjectTabContainer .tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      AppState.activeSubject = btn.getAttribute("data-subject");
      updateActiveTabUI();
      renderCatalog();
    });
  });

  // Hero subject mini cards
  document.querySelectorAll(".hero-subject-cards .subject-mini-card").forEach(card => {
    card.addEventListener("click", () => {
      AppState.activeSubject = card.getAttribute("data-filter");
      updateActiveTabUI();
      renderCatalog();
      const filterBar = document.getElementById("filterBar");
      if (filterBar) {
        filterBar.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Difficulty filter
  const diffSelect = document.getElementById("difficultyFilter");
  if (diffSelect) {
    diffSelect.addEventListener("change", (e) => {
      AppState.activeDifficulty = e.target.value;
      renderCatalog();
    });
  }

  // Sort filter
  const sortSelect = document.getElementById("sortFilter");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      AppState.activeSort = e.target.value;
      renderCatalog();
    });
  }

  // Reader modal actions
  const btnCloseReader = document.getElementById("btnCloseReader");
  if (btnCloseReader) btnCloseReader.addEventListener("click", closeNoteReader);

  const readerOverlay = document.getElementById("readerOverlay");
  if (readerOverlay) {
    readerOverlay.addEventListener("click", (e) => {
      if (e.target === readerOverlay) closeNoteReader();
    });
  }

  const btnCopyLink = document.getElementById("btnCopyNoteLink");
  if (btnCopyLink) {
    btnCopyLink.addEventListener("click", () => {
      if (!AppState.activeNote) return;
      const url = `${window.location.origin}${window.location.pathname}#note-${AppState.activeNote.id}`;
      navigator.clipboard.writeText(url).then(() => {
        showToast("Direct note link copied to clipboard!", "🔗");
      });
    });
  }

  const btnExportMD = document.getElementById("btnExportMarkdown");
  if (btnExportMD) btnExportMD.addEventListener("click", exportNoteToMarkdown);

  const btnNarrate = document.getElementById("btnNarrateNote");
  if (btnNarrate) btnNarrate.addEventListener("click", toggleSpeechNarration);

  const btnPrint = document.getElementById("btnPrintNote");
  if (btnPrint) {
    btnPrint.addEventListener("click", () => {
      window.print();
    });
  }

  const btnModalBookmark = document.getElementById("btnBookmarkNote");
  if (btnModalBookmark) {
    btnModalBookmark.addEventListener("click", () => {
      if (AppState.activeNote) toggleBookmark(AppState.activeNote.id);
    });
  }

  // Creator modal actions
  const btnOpenCreate = document.getElementById("btnOpenCreateNote");
  if (btnOpenCreate) btnOpenCreate.addEventListener("click", openCreatorModal);

  const btnCloseCreator = document.getElementById("btnCloseCreator");
  if (btnCloseCreator) btnCloseCreator.addEventListener("click", closeCreatorModal);

  const btnCancelCreator = document.getElementById("btnCancelCreator");
  if (btnCancelCreator) btnCancelCreator.addEventListener("click", closeCreatorModal);

  const creatorOverlay = document.getElementById("creatorOverlay");
  if (creatorOverlay) {
    creatorOverlay.addEventListener("click", (e) => {
      if (e.target === creatorOverlay) closeCreatorModal();
    });
  }

  // Practice Quiz modal actions
  const btnOpenQuiz = document.getElementById("btnOpenQuiz");
  if (btnOpenQuiz) btnOpenQuiz.addEventListener("click", openQuizModal);

  const btnCloseQuiz = document.getElementById("btnCloseQuiz");
  if (btnCloseQuiz) btnCloseQuiz.addEventListener("click", closeQuizModal);

  const quizOverlay = document.getElementById("quizOverlay");
  if (quizOverlay) {
    quizOverlay.addEventListener("click", (e) => {
      if (e.target === quizOverlay) closeQuizModal();
    });
  }

  document.querySelectorAll("#quizSubjectTabs .cheat-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const s = btn.getAttribute("data-quiz-subject");
      resetQuiz(s);
    });
  });

  const btnRevealAnswer = document.getElementById("btnRevealAnswer");
  if (btnRevealAnswer) btnRevealAnswer.addEventListener("click", revealQuizAnswer);

  const btnMarkReview = document.getElementById("btnMarkReview");
  if (btnMarkReview) btnMarkReview.addEventListener("click", () => evaluateQuizAnswer(false));

  const btnMarkGotIt = document.getElementById("btnMarkGotIt");
  if (btnMarkGotIt) btnMarkGotIt.addEventListener("click", () => evaluateQuizAnswer(true));

  const btnRestartQuiz = document.getElementById("btnRestartQuiz");
  if (btnRestartQuiz) {
    btnRestartQuiz.addEventListener("click", () => resetQuiz(AppState.quiz.subject));
  }

  // Formula cheat sheet actions
  const btnOpenCheat = document.getElementById("btnOpenCheatSheet");
  if (btnOpenCheat) btnOpenCheat.addEventListener("click", () => openCheatSheetModal("mathematics"));

  const btnCloseCheat = document.getElementById("btnCloseCheat");
  if (btnCloseCheat) btnCloseCheat.addEventListener("click", closeCheatSheetModal);

  const cheatOverlay = document.getElementById("cheatOverlay");
  if (cheatOverlay) {
    cheatOverlay.addEventListener("click", (e) => {
      if (e.target === cheatOverlay) closeCheatSheetModal();
    });
  }

  document.querySelectorAll("#cheatTabs .cheat-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const s = btn.getAttribute("data-cheat-subject");
      renderCheatSheet(s);
    });
  });

  // Bookmarks drawer actions
  const btnOpenBookmarks = document.getElementById("btnOpenBookmarks");
  if (btnOpenBookmarks) btnOpenBookmarks.addEventListener("click", openBookmarksDrawer);

  const btnCloseBookmarks = document.getElementById("btnCloseBookmarks");
  if (btnCloseBookmarks) btnCloseBookmarks.addEventListener("click", closeBookmarksDrawer);

  const drawerOverlay = document.getElementById("drawerOverlay");
  if (drawerOverlay) {
    drawerOverlay.addEventListener("click", (e) => {
      if (e.target === drawerOverlay) closeBookmarksDrawer();
    });
  }

  // Keyboard shortcut: Escape closes active modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeNoteReader();
      closeCreatorModal();
      closeQuizModal();
      closeCheatSheetModal();
      closeBookmarksDrawer();
    }
  });

  // Check URL Hash for deep-linking
  if (window.location.hash && window.location.hash.startsWith("#note-")) {
    const noteId = window.location.hash.replace("#note-", "");
    setTimeout(() => {
      openNoteReader(noteId);
    }, 250);
  }

  // Re-render once window is fully loaded (ensures KaTeX fonts/scripts are hot)
  window.addEventListener("load", () => {
    renderCatalog();
  });
});

