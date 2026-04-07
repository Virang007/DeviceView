const dom = {
  dropdownBtn: document.getElementById('dropdownBtn'),
  dropdown: document.getElementById('deviceDropdown'),
  dropdownContent: document.getElementById('dropdownContent'),
  urlInput: document.getElementById('urlInput'),
  runBtn: document.getElementById('runBtn'),
  workspace: document.getElementById('workspace'),
  settingsBtn: document.getElementById('settingsBtn'),
  sidebarOverlay: document.getElementById('sidebarOverlay'),
  settingsSidebar: document.getElementById('settingsSidebar'),
  closeSidebarBtn: document.getElementById('closeSidebarBtn'),
  genUrlInput: document.getElementById('genUrlInput'),
  generateBtn: document.getElementById('generateBtn'),
  resultGroup: document.getElementById('resultGroup'),
  shareUrlInput: document.getElementById('shareUrlInput'),
  copyShareBtn: document.getElementById('copyShareBtn')
};

function renderDropdown() {
  dom.dropdownContent.innerHTML = '';
  deviceGroups.forEach(g => {
    const title = document.createElement('div');
    title.className = 'group-title';
    title.textContent = g.group;
    dom.dropdownContent.appendChild(title);

    g.devices.forEach(d => {
      const label = document.createElement('label');
      label.className = 'device-option';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = d.selected;
      cb.onchange = (e) => {
        d.selected = e.target.checked;
        renderWorkspace();
      };

      label.appendChild(cb);
      label.appendChild(document.createTextNode(` ${d.name} (${d.width}x${d.height})`));
      dom.dropdownContent.appendChild(label);
    });
  });
}

function getValidUrl(val) {
  if (!val) return '';
  if (!/^https?:\/\//i.test(val)) {
    return 'https://' + val;
  }
  return val;
}

function handleRun() {
  const rawVal = dom.urlInput.value.trim();
  if (!rawVal) return;
  state.url = getValidUrl(rawVal);
  dom.urlInput.value = state.url;
  renderWorkspace();
}

dom.runBtn.addEventListener('click', handleRun);
dom.urlInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') handleRun();
});

dom.dropdownBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  dom.dropdown.classList.toggle('open');
});

document.addEventListener('click', (e) => {
  if (!dom.dropdown.contains(e.target)) {
    dom.dropdown.classList.remove('open');
  }
});

function getFrameStyles(d) {
  const w = d.isLandscape ? d.height : d.width;
  const h = d.isLandscape ? d.width : d.height;
  return `width: ${w}px; height: ${h}px;`;
}

function renderWorkspace() {
  dom.workspace.innerHTML = '';
  const selected = state.devices.filter(d => d.selected);

  if (selected.length === 0) {
    dom.workspace.innerHTML = '<div style="color:var(--text-muted); padding:3rem; text-align:center; font-size:1.2rem;">Please select at least one device from the dropdown menu.</div>';
    return;
  }

  selected.forEach(d => {
    const wrapper = document.createElement('div');
    wrapper.className = 'preview-wrapper';

    const w = d.isLandscape ? d.height : d.width;
    const h = d.isLandscape ? d.width : d.height;

    // Handle scaling for very wide devices to fit screen width
    const maxW = window.innerWidth * 0.9;
    const scale = w > maxW ? maxW / w : 1;

    if (scale < 1) {
      wrapper.style.transform = `scale(${scale})`;
      wrapper.style.transformOrigin = 'top center';
      wrapper.style.marginBottom = `-${h * (1 - scale)}px`;
    }

    let rotationBtnHtml = '';
    if (d.groupType !== 'desktop') {
      rotationBtnHtml = `<button class="rotate-btn" title="Rotate"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2v6h-6"></path><path d="M21 13a9 9 0 1 1-3-7.7L21 8"></path></svg></button>`;
    }

    let desktopBarHtml = '';
    if (d.groupType === 'desktop') {
      if (d.id === 'desk2') {
        // Windows 11-style frame
        desktopBarHtml = `
          <div class="win-titlebar">
            <div class="win-titlebar-left">
              <div class="win-logo">
                <div class="win-logo-grid"><span></span><span></span><span></span><span></span></div>
              </div>
              <div class="win-tab">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle></svg>
                New Tab
              </div>
            </div>
            <div class="win-addressbar">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              ${state.url}
            </div>
            <div class="win-controls">
              <button class="win-ctrl" title="Minimize">&#x2212;</button>
              <button class="win-ctrl" title="Maximize">&#x25A1;</button>
              <button class="win-ctrl close" title="Close">&#x2715;</button>
            </div>
          </div>`;
      } else {
        // macOS-style frame (Standard Desktop)
        desktopBarHtml = `<div class="browser-bar"><div class="browser-dot"></div><div class="browser-dot"></div><div class="browser-dot"></div></div>`;
      }
    }

    let homeBtnHtml = `<button class="home-btn" title="Home"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg></button>`;
    let reloadBtnHtml = `<button class="reload-btn" title="Reload"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg></button>`;

    wrapper.innerHTML = `
    <div class="preview-header" style="width: ${w}px; max-width: 100%;">
      <div class="preview-title">
        ${d.name}
        <span class="preview-subtitle">${w} x ${h} ${d.isLandscape ? '(Landscape)' : ''}</span>
      </div>
      <div class="preview-controls">
        ${homeBtnHtml}
        ${rotationBtnHtml}
        ${reloadBtnHtml}
      </div>
    </div>
    <div class="device-frame frame-${d.groupType === 'desktop' && d.id === 'desk2' ? 'windows' : d.groupType} ${d.isLandscape ? 'landscape' : ''}" style="${getFrameStyles(d)}">
      ${desktopBarHtml}
      <div class="iframe-container" style="${d.groupType === 'desktop' ? `height: calc(100% - 36px);` : ''}">
        <div class="loader">
          <div class="spinner"></div>
          <span>Connecting...</span>
        </div>
        <iframe src="${state.url}" title="${d.name}"></iframe>
      </div>
    </div>
  `;

    dom.workspace.appendChild(wrapper);

    const iframe = wrapper.querySelector('iframe');
    const loader = wrapper.querySelector('.loader');
    iframe.onload = () => {
      loader.classList.add('hidden');
    };

    const reloadBtn = wrapper.querySelector('.reload-btn');
    reloadBtn.onclick = () => {
      loader.classList.remove('hidden');
      iframe.src = iframe.src;
    };

    const homeBtn = wrapper.querySelector('.home-btn');
    homeBtn.onclick = () => {
      loader.classList.remove('hidden');
      iframe.src = state.url;
    };

    if (d.groupType !== 'desktop') {
      const rotateBtn = wrapper.querySelector('.rotate-btn');
      rotateBtn.onclick = () => {
        d.isLandscape = !d.isLandscape;
        renderWorkspace();
      };
    }
  });

  // Window resize handler for scaling readjustments
  window.onresize = renderWorkspace;
}

// Sidebar Logic
function closeSidebar() {
  dom.settingsSidebar.classList.remove('open');
  dom.sidebarOverlay.classList.remove('open');
}

dom.settingsBtn.addEventListener('click', () => {
  dom.settingsSidebar.classList.add('open');
  dom.sidebarOverlay.classList.add('open');
  dom.genUrlInput.value = state.url;
  dom.resultGroup.classList.remove('show');
});

dom.closeSidebarBtn.addEventListener('click', closeSidebar);
dom.sidebarOverlay.addEventListener('click', closeSidebar);

// Explicit Generation Logic
dom.generateBtn.addEventListener('click', () => {
  const rawVal = dom.genUrlInput.value.trim();
  if (!rawVal) return;
  const valid = getValidUrl(rawVal);
  const encodedUrl = encodeURIComponent(valid);
  const newUrl = window.location.origin + window.location.pathname + '?url=' + encodedUrl;
  dom.shareUrlInput.value = newUrl;
  dom.resultGroup.classList.add('show');
  history.replaceState(null, '', '?url=' + encodedUrl);
});

dom.copyShareBtn.addEventListener('click', () => {
  if (!dom.shareUrlInput.value) return;
  dom.shareUrlInput.select();
  document.execCommand("copy");

  const originalText = dom.copyShareBtn.innerHTML;
  dom.copyShareBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Copied!';
  setTimeout(() => {
    dom.copyShareBtn.innerHTML = originalText;
  }, 2000);
});

// Check URL parameters for Auto-Preview
const params = new URLSearchParams(window.location.search);
const urlParam = params.get("url");
if (urlParam) {
  state.url = decodeURIComponent(urlParam);
}

// Initial Boot
dom.urlInput.value = state.url;
renderDropdown();
renderWorkspace();

// Highlight Manage Devices button for 5 seconds on load
dom.dropdownBtn.classList.add('highlight-manage-btn');
setTimeout(() => {
  dom.dropdownBtn.classList.remove('highlight-manage-btn');
}, 5000);

// Update footer year
const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
