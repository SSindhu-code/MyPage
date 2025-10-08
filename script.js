// All menu bar button functionality removed

// Dock interactivity
const dockApps = [
  'finder','launchpad','mail','appstore','settings','terminal',
  'git','github','newapp','newapp2','terraform','docker','kubernetes','aws','prometheus','vault','postman','jfrog','slack','jira','bin'
];
dockApps.forEach(app => {
  const el = document.getElementById('dock-' + app);
  if (!el) return;
  el.addEventListener('click', e => {
    e.stopPropagation();
    if (app === 'terminal') {
      showTerminal();
    } else if (app === 'newapp') {
      openVSCode();
    } else {
      alert('Opening ' + el.dataset.app);
    }
  });
});

// Terminal animation and typing effect
let terminalVisible = false;
let terminalInterval = null;
let typingTimeouts = [];
let dancing = false;
const TERMINAL_PROMPT = "ssindhu@Sindhu's-MacBook-Pro ~ % ";
let terminalScript = [
  'mkdir devproject',
  'code .'
];

function handleCommandExecution(command, callback) {
  if (command === 'mkdir devproject') {
    // Show folder creation on desktop after a brief delay
    setTimeout(() => {
      createDesktopFolder();
    }, 500);
    callback();
  } else if (command === 'code .') {
    // Stop terminal animation and minimize terminal, then dance VS Code icon
    clearInterval(terminalInterval);
    terminalInterval = null;
    setTimeout(() => {
      hideTerminal();
      // Start dancing VS Code icon and then open it
      danceDockVSCodeIcon(() => {
        openVSCode();
      });
    }, 800);
    callback();
  } else {
    callback();
  }
}

function createDesktopFolder() {
  // Create folder element
  const folder = document.createElement('div');
  folder.className = 'desktop-folder';
  folder.id = 'devproject-folder';
  folder.style.position = 'fixed';
  folder.style.top = '120px';
  folder.style.left = '50px';
  folder.style.width = '80px';
  folder.style.height = '100px';
  folder.style.display = 'flex';
  folder.style.flexDirection = 'column';
  folder.style.alignItems = 'center';
  folder.style.cursor = 'pointer';
  folder.style.opacity = '0';
  folder.style.transform = 'scale(0.8)';
  folder.style.transition = 'all 0.5s cubic-bezier(0.4, 2, 0.6, 1)';
  
  // Folder icon using SVG
  const folderIcon = document.createElement('img');
  folderIcon.src = 'icons/Mac Folder.png';
  folderIcon.alt = 'devproject folder';
  folderIcon.style.width = '60px';
  folderIcon.style.height = '60px';
  folderIcon.style.marginBottom = '8px';
  
  // Folder name
  const folderName = document.createElement('div');
  folderName.textContent = 'devproject';
  folderName.style.color = 'white';
  folderName.style.fontSize = '12px';
  folderName.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  folderName.style.textAlign = 'center';
  folderName.style.textShadow = '0 1px 2px rgba(0,0,0,0.5)';
  
  folder.appendChild(folderIcon);
  folder.appendChild(folderName);
  document.body.appendChild(folder);
  
  // Animate folder appearance
  setTimeout(() => {
    folder.style.opacity = '1';
    folder.style.transform = 'scale(1)';
  }, 100);
}

function danceDockVSCodeIcon(callback) {
  const dockIcon = document.getElementById('dock-newapp'); // VS Code icon
  if (!dockIcon) {
    if (callback) callback();
    return;
  }
  dancing = true;
  dockIcon.style.transition = 'transform 0.7s cubic-bezier(.4,2,.6,1)';
  let count = 0;
  function upDown() {
    if (count >= 3) {
      dancing = false;
      dockIcon.style.transform = 'translateY(0)';
      if (callback) callback();
      return;
    }
    // Move up
    dockIcon.style.transform = 'translateY(-30px)';
    setTimeout(() => {
      // Move back to original position
      dockIcon.style.transform = 'translateY(0)';
      setTimeout(() => {
        count++;
        upDown();
      }, 700);
    }, 700);
  }
  upDown();
}

function openVSCode() {
  // Create full screen VS Code window simulation
  const vscode = document.createElement('div');
  vscode.className = 'vscode-window';
  vscode.style.position = 'fixed';
  vscode.style.top = '0';
  vscode.style.left = '0';
  vscode.style.width = '100vw';
  vscode.style.height = '100vh';
  vscode.style.background = '#1e1e1e';
  vscode.style.zIndex = '9999';
  vscode.style.opacity = '0';
  vscode.style.transform = 'scale(0.8)';
  vscode.style.transition = 'all 0.5s cubic-bezier(0.4, 2, 0.6, 1)';
  vscode.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  
  // Top navigation bar
  const topBar = document.createElement('div');
  topBar.style.height = '40px';
  topBar.style.background = '#2d2d30';
  topBar.style.display = 'flex';
  topBar.style.alignItems = 'center';
  topBar.style.justifyContent = 'space-between';
  topBar.style.padding = '0 10px';
  topBar.style.fontSize = '13px';
  topBar.style.color = '#cccccc';
  
  // Left side with navigation buttons
  const leftNav = document.createElement('div');
  leftNav.style.display = 'flex';
  leftNav.style.alignItems = 'center';
  leftNav.style.gap = '15px';
  leftNav.innerHTML = `
    <div style="display: flex; gap: 10px;">
      <span style="color: #666;">←</span>
      <span style="color: #666;">→</span>
    </div>
    <input type="text" placeholder="Search" style="background: #3c3c3c; border: none; color: #ccc; padding: 4px 8px; border-radius: 4px; width: 400px; font-size: 13px;">
  `;
  
  // Right side with icons
  const rightNav = document.createElement('div');
  rightNav.style.display = 'flex';
  rightNav.style.gap = '15px';
  rightNav.style.alignItems = 'center';
  rightNav.innerHTML = `
    <span style="color: #666;">⚙</span>
    <span style="color: #666;">□</span>
    <span style="color: #666;">⊞</span>
    <span style="color: #666;">⊟</span>
  `;
  
  topBar.appendChild(leftNav);
  topBar.appendChild(rightNav);
  
  // Main content container
  const mainContainer = document.createElement('div');
  mainContainer.style.display = 'flex';
  mainContainer.style.height = 'calc(100vh - 40px)';
  
  // Left activity bar
  const activityBar = document.createElement('div');
  activityBar.style.width = '48px';
  activityBar.style.background = '#333333';
  activityBar.style.display = 'flex';
  activityBar.style.flexDirection = 'column';
  activityBar.style.alignItems = 'center';
  activityBar.style.padding = '10px 0';
  activityBar.style.gap = '20px';
  activityBar.innerHTML = `
    <div style="color: #007acc; font-size: 24px;">📁</div>
    <div style="color: #666; font-size: 24px;">🔍</div>
    <div style="color: #666; font-size: 24px;">🔗</div>
    <div style="color: #666; font-size: 24px;">▶</div>
    <div style="color: #666; font-size: 24px;">🐛</div>
    <div style="color: #666; font-size: 24px;">⚡</div>
    <div style="color: #666; font-size: 24px;">🧩</div>
    <div style="color: #666; font-size: 24px;">⚙</div>
  `;
  
  // Explorer sidebar
  const explorer = document.createElement('div');
  explorer.style.width = '250px';
  explorer.style.background = '#252526';
  explorer.style.borderRight = '1px solid #3e3e42';
  explorer.style.display = 'flex';
  explorer.style.flexDirection = 'column';
  explorer.style.color = '#cccccc';
  explorer.style.fontSize = '13px';
  
  // Explorer header
  const explorerHeader = document.createElement('div');
  explorerHeader.style.padding = '8px 16px';
  explorerHeader.style.borderBottom = '1px solid #3e3e42';
  explorerHeader.style.display = 'flex';
  explorerHeader.style.justifyContent = 'space-between';
  explorerHeader.style.alignItems = 'center';
  explorerHeader.innerHTML = `
    <span style="font-weight: bold; font-size: 11px; text-transform: uppercase;">EXPLORER</span>
    <span style="color: #666;">...</span>
  `;
  
  // No folder opened section
  const noFolder = document.createElement('div');
  noFolder.style.padding = '16px';
  noFolder.style.display = 'flex';
  noFolder.style.flexDirection = 'column';
  noFolder.style.gap = '12px';
  noFolder.innerHTML = `
    <div style="font-weight: bold; margin-bottom: 8px;">NO FOLDER OPENED</div>
    <div style="color: #cccccc; font-size: 12px; line-height: 1.4;">
      You have not yet opened a folder.
    </div>
    <button style="background: #0e639c; color: white; border: none; padding: 8px 16px; border-radius: 2px; font-size: 13px; cursor: pointer;">Open Folder</button>
    <div style="color: #cccccc; font-size: 12px; line-height: 1.4; margin-top: 8px;">
      Opening a folder will close all currently open editors. To keep them open, <span style="color: #4fc3f7;">add a folder</span> instead.
    </div>
    <div style="color: #cccccc; font-size: 12px; margin-top: 12px;">
      You can clone a repository locally.
    </div>
    <button style="background: #0e639c; color: white; border: none; padding: 8px 16px; border-radius: 2px; font-size: 13px; cursor: pointer; margin-top: 8px;">Clone Repository</button>
    <div style="color: #cccccc; font-size: 12px; line-height: 1.4; margin-top: 12px;">
      To learn more about how to use Git and source control in VS Code <span style="color: #4fc3f7;">read our docs</span>.
    </div>
    <div style="color: #cccccc; font-size: 12px; margin-top: 16px;">
      You can also <span style="color: #4fc3f7;">open a Java project folder</span>, or <span style="color: #4fc3f7;">create a new Java project</span> by clicking the button below.
    </div>
    <button style="background: #0e639c; color: white; border: none; padding: 8px 16px; border-radius: 2px; font-size: 13px; cursor: pointer; margin-top: 8px;">Create Java Project</button>
  `;
  
  explorer.appendChild(explorerHeader);
  explorer.appendChild(noFolder);
  
  // Main editor area
  const editorArea = document.createElement('div');
  editorArea.style.flex = '1';
  editorArea.style.background = '#1e1e1e';
  editorArea.style.display = 'flex';
  editorArea.style.flexDirection = 'column';
  
  // Welcome tab
  const welcomeTab = document.createElement('div');
  welcomeTab.style.height = '35px';
  welcomeTab.style.background = '#2d2d30';
  welcomeTab.style.borderBottom = '1px solid #3e3e42';
  welcomeTab.style.display = 'flex';
  welcomeTab.style.alignItems = 'center';
  welcomeTab.style.padding = '0 16px';
  welcomeTab.style.color = '#cccccc';
  welcomeTab.style.fontSize = '13px';
  welcomeTab.innerHTML = `
    <span style="margin-right: 8px;">📄</span>
    <span>Welcome</span>
    <span style="margin-left: 8px; color: #666;">×</span>
  `;
  
  // Welcome content
  const welcomeContent = document.createElement('div');
  welcomeContent.style.flex = '1';
  welcomeContent.style.padding = '40px';
  welcomeContent.style.display = 'flex';
  welcomeContent.style.flexDirection = 'column';
  welcomeContent.style.gap = '32px';
  
  const welcomeHeader = document.createElement('div');
  welcomeHeader.innerHTML = `
    <h1 style="font-size: 48px; font-weight: 100; margin: 0; color: #cccccc;">Visual Studio Code</h1>
    <p style="font-size: 18px; margin: 8px 0 0 0; color: #999;">Editing evolved</p>
  `;
  
  const startSection = document.createElement('div');
  startSection.innerHTML = `
    <h3 style="color: #cccccc; font-size: 16px; margin: 0 0 16px 0;">Start</h3>
    <div style="display: flex; flex-direction: column; gap: 8px;">
      <div style="color: #4fc3f7; cursor: pointer; font-size: 14px;">📄 New File...</div>
      <div style="color: #4fc3f7; cursor: pointer; font-size: 14px;">📁 Open...</div>
      <div style="color: #4fc3f7; cursor: pointer; font-size: 14px;">🔗 Clone Git Repository...</div>
      <div style="color: #4fc3f7; cursor: pointer; font-size: 14px;">⚡ Connect to...</div>
      <div style="color: #4fc3f7; cursor: pointer; font-size: 14px;">🏗️ Generate New Workspace...</div>
    </div>
  `;
  
  const recentSection = document.createElement('div');
  recentSection.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
      <h3 style="color: #cccccc; font-size: 16px; margin: 0;">Recent</h3>
    </div>
    <div style="display: flex; flex-direction: column; gap: 6px; font-size: 14px;">
      <div style="color: #4fc3f7; cursor: pointer;"><span style="color: #4fc3f7;">portfolio</span> ~/Desktop/Programming/Sindhu</div>
      <div style="color: #4fc3f7; cursor: pointer;"><span style="color: #4fc3f7;">portfolio</span> ~/Desktop/Programming/Projects</div>
      <div style="color: #4fc3f7; cursor: pointer;"><span style="color: #4fc3f7;">studybuddy</span> ~/Desktop/Programming/Projects</div>
      <div style="color: #4fc3f7; cursor: pointer;"><span style="color: #4fc3f7;">client</span> ~/Desktop/Programming/Projects/studybuddy</div>
      <div style="color: #4fc3f7; cursor: pointer;"><span style="color: #4fc3f7;">new</span> ~/Desktop/Programming/Projects/studybuddy</div>
      <div style="color: #4fc3f7; cursor: pointer; margin-top: 8px;">More...</div>
    </div>
  `;
  
  const walkthroughsSection = document.createElement('div');
  walkthroughsSection.innerHTML = `
    <h3 style="color: #cccccc; font-size: 16px; margin: 0 0 16px 0;">Walkthroughs</h3>
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: #2d2d30; border-radius: 4px; cursor: pointer;">
        <div style="color: #4fc3f7; font-size: 16px;">📚</div>
        <span style="color: #cccccc; font-size: 14px;">Learn the Fundamentals</span>
      </div>
      <div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: #2d2d30; border-radius: 4px; cursor: pointer;">
        <div style="color: #4fc3f7; font-size: 16px;">🔗</div>
        <div style="display: flex; flex-direction: column;">
          <span style="color: #cccccc; font-size: 14px;">Get Started With GitLens</span>
          <span style="color: #999; font-size: 12px;">Updated</span>
        </div>
      </div>
      <div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: #2d2d30; border-radius: 4px; cursor: pointer;">
        <div style="color: #4fc3f7; font-size: 16px;">🐍</div>
        <div style="display: flex; flex-direction: column;">
          <span style="color: #cccccc; font-size: 14px;">Get Started with Python Development</span>
          <span style="color: #999; font-size: 12px;">Updated</span>
        </div>
      </div>
      <div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: #2d2d30; border-radius: 4px; cursor: pointer;">
        <div style="color: #4fc3f7; font-size: 16px;">📓</div>
        <div style="display: flex; flex-direction: column;">
          <span style="color: #cccccc; font-size: 14px;">Get Started with Jupyter Notebooks</span>
          <span style="color: #999; font-size: 12px;">Updated</span>
        </div>
      </div>
      <div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: #2d2d30; border-radius: 4px; cursor: pointer;">
        <div style="color: #4fc3f7; font-size: 16px;">⚡</div>
        <div style="display: flex; flex-direction: column;">
          <span style="color: #cccccc; font-size: 14px;">Get Started with C++ Development</span>
          <span style="color: #999; font-size: 12px;">Updated</span>
        </div>
      </div>
      <div style="color: #4fc3f7; cursor: pointer; font-size: 14px; margin-top: 8px;">More...</div>
    </div>
  `;
  
  // Right side panels container
  const rightContainer = document.createElement('div');
  rightContainer.style.flex = '1';
  rightContainer.style.display = 'flex';
  rightContainer.style.gap = '32px';
  rightContainer.appendChild(startSection);
  rightContainer.appendChild(recentSection);
  rightContainer.appendChild(walkthroughsSection);
  
  welcomeContent.appendChild(welcomeHeader);
  welcomeContent.appendChild(rightContainer);
  
  editorArea.appendChild(welcomeTab);
  editorArea.appendChild(welcomeContent);
  
  // Bottom status bar
  const statusBar = document.createElement('div');
  statusBar.style.height = '22px';
  statusBar.style.background = '#007acc';
  statusBar.style.display = 'flex';
  statusBar.style.alignItems = 'center';
  statusBar.style.justifyContent = 'space-between';
  statusBar.style.padding = '0 10px';
  statusBar.style.fontSize = '12px';
  statusBar.style.color = 'white';
  
  const leftStatus = document.createElement('div');
  leftStatus.style.display = 'flex';
  leftStatus.style.gap = '15px';
  leftStatus.innerHTML = `
    <span>🔗 Launched</span>
    <span>⚠ 0 ⭕ 0</span>
    <span>📄</span>
    <span>⬇</span>
    <span>🔄</span>
    <span>🔔</span>
    <span>❌</span>
  `;
  
  const rightStatus = document.createElement('div');
  rightStatus.style.display = 'flex';
  rightStatus.style.gap = '15px';
  rightStatus.innerHTML = `
    <span>⚙ Go Live</span>
    <span>🎧 Ln 1, Col 1</span>
    <span>📊 Spaces: 4</span>
    <span>🌐 UTF-8</span>
    <span>📋 LF</span>
    <span>💾 WindsurfV1 {...}</span>
    <span>💻 QuickLaß</span>
    <span>🔔</span>
    <span>❌</span>
  `;
  
  statusBar.appendChild(leftStatus);
  statusBar.appendChild(rightStatus);
  
  // Bottom panels
  const bottomPanel = document.createElement('div');
  bottomPanel.style.height = '200px';
  bottomPanel.style.background = '#1e1e1e';
  bottomPanel.style.borderTop = '1px solid #3e3e42';
  bottomPanel.style.display = 'flex';
  bottomPanel.style.flexDirection = 'column';
  
  const bottomTabs = document.createElement('div');
  bottomTabs.style.height = '35px';
  bottomTabs.style.background = '#2d2d30';
  bottomTabs.style.display = 'flex';
  bottomTabs.style.alignItems = 'center';
  bottomTabs.style.gap = '20px';
  bottomTabs.style.padding = '0 16px';
  bottomTabs.style.fontSize = '13px';
  bottomTabs.style.color = '#cccccc';
  bottomTabs.innerHTML = `
    <span style="color: #ccc; border-bottom: 2px solid #007acc; padding-bottom: 8px;">🎵 SPOTIFY LYRICS: NOW PLAYING</span>
    <span style="color: #666;">👤 OUTLINE</span>
    <span style="color: #666;">⏱️ TIMELINE</span>
    <span style="color: #666;">🔵 MAVEN</span>
  `;
  
  const spotifyContent = document.createElement('div');
  spotifyContent.style.flex = '1';
  spotifyContent.style.padding = '20px';
  spotifyContent.style.display = 'flex';
  spotifyContent.style.flexDirection = 'column';
  spotifyContent.style.alignItems = 'center';
  spotifyContent.style.justifyContent = 'center';
  spotifyContent.style.color = '#cccccc';
  spotifyContent.innerHTML = `
    <h3 style="margin: 0 0 8px 0; font-size: 18px;">No track currently playing</h3>
    <p style="margin: 0; font-size: 14px; color: #999;">Start playing a song on Spotify to see lyrics here</p>
  `;
  
  bottomPanel.appendChild(bottomTabs);
  bottomPanel.appendChild(spotifyContent);
  
  mainContainer.appendChild(activityBar);
  mainContainer.appendChild(explorer);
  mainContainer.appendChild(editorArea);
  
  vscode.appendChild(topBar);
  vscode.appendChild(mainContainer);
  vscode.appendChild(bottomPanel);
  vscode.appendChild(statusBar);
  document.body.appendChild(vscode);
  
  // Animate VS Code window appearance
  setTimeout(() => {
    vscode.style.opacity = '1';
    vscode.style.transform = 'scale(1)';
  }, 100);
  
  // Auto close after 8 seconds
  setTimeout(() => {
    vscode.style.opacity = '0';
    vscode.style.transform = 'scale(0.8)';
    setTimeout(() => vscode.remove(), 500);
  }, 8000);
}

function typeScriptInTerminal(lines, preEl, lineIdx = 0) {
  if (lineIdx >= lines.length) return;
  // Create a span for the prompt and a span for the command
  preEl.innerHTML += (lineIdx > 0 ? '<br>' : '');
  const promptSpan = document.createElement('span');
  promptSpan.textContent = TERMINAL_PROMPT;
  promptSpan.style.opacity = '0';
  promptSpan.style.transition = 'opacity 0.4s';
  preEl.appendChild(promptSpan);
  const cmdSpan = document.createElement('span');
  preEl.appendChild(cmdSpan);
  // Fade in the prompt
  setTimeout(() => {
    promptSpan.style.opacity = '1';
    // After fade in, start typing the command
    let i = 0;
    function typeChar() {
      if (i <= lines[lineIdx].length) {
        cmdSpan.textContent = lines[lineIdx].slice(0, i);
        i++;
        typingTimeouts.push(setTimeout(typeChar, 60));
      } else {
        // Command finished typing, handle special commands
        handleCommandExecution(lines[lineIdx], () => {
          setTimeout(() => typeScriptInTerminal(lines, preEl, lineIdx + 1), 800);
        });
      }
    }
    typeChar();
  }, 50);
}

function createTerminalElement() {
  let term = document.getElementById('popup-terminal');
  if (!term) {
    term = document.createElement('div');
    term.id = 'popup-terminal';
    term.style.display = 'none';
    term.innerHTML = `
      <div class="terminal-header">
        <span class="term-dot red"></span>
        <span class="term-dot yellow"></span>
        <span class="term-dot green"></span>
        <span class="term-title">Terminal</span>
        <span class="term-close">×</span>
      </div>
      <div class="terminal-body">
        <pre></pre>
      </div>
    `;
    document.body.appendChild(term);
    document.querySelector('#popup-terminal .term-close').onclick = () => {
      clearInterval(terminalInterval);
      typingTimeouts.forEach(clearTimeout);
      term.remove();
      terminalVisible = false;
    };
  }
  return term;
}

function danceDockTerminalIcon(callback) {
  const dockIcon = document.getElementById('dock-terminal');
  if (!dockIcon) {
    if (callback) callback();
    return;
  }
  dancing = true;
  dockIcon.style.transition = 'transform 0.7s cubic-bezier(.4,2,.6,1)';
  let count = 0;
  function upDown() {
    if (count >= 3) {
      dancing = false;
      dockIcon.style.transform = 'translateY(0)';
      if (callback) callback();
      return;
    }
    // Move up
    dockIcon.style.transform = 'translateY(-30px)';
    setTimeout(() => {
      // Move back to original position
      dockIcon.style.transform = 'translateY(0)';
      setTimeout(() => {
        count++;
        upDown();
      }, 700);
    }, 700);
  }
  upDown();
}

function showTerminal(auto = false, startTyping = true) {
  let term = createTerminalElement();
  term.style.display = 'block';
  term.style.transition = 'top 0.5s cubic-bezier(.4,2,.6,1)';
  term.style.top = '38%';
  term.style.opacity = '1';
  terminalVisible = true;

  // Typing effect
  const pre = term.querySelector('pre');
  typingTimeouts.forEach(clearTimeout);
  if (startTyping) {
    typeScriptInTerminal(terminalScript, pre);
  } else {
    pre.textContent = '';
  }
}

function hideTerminal() {
  const term = document.getElementById('popup-terminal');
  if (term) {
    term.style.transition = 'all 0.5s cubic-bezier(.4,2,.6,1)';
    term.style.top = '100%';
    term.style.opacity = '0';
    term.style.transform = 'scale(0.8)';
    setTimeout(() => {
      term.style.display = 'none';
      terminalVisible = false;
    }, 500);
  }
}

function toggleTerminalAnimation() {
  if (!terminalVisible) {
    showTerminal(true);
  } else {
    hideTerminal();
  }
}

// Start animation on page load
document.addEventListener('DOMContentLoaded', () => {
  // Make the dock terminal icon dance, then show the terminal popup and start typing
  danceDockTerminalIcon(() => {
    showTerminal(true, true);
    terminalInterval = setInterval(toggleTerminalAnimation, 3000);
  });
});

// Dynamic menubar date and time
function updateMenuTime() {
  const el = document.querySelector('.menu-time');
  if (!el) return;
  const now = new Date();
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  let h = now.getHours();
  const m = now.getMinutes();
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12; if (h === 0) h = 12;
  const min = m < 10 ? '0'+m : m;
  const str = `${days[now.getDay()]} ${months[now.getMonth()]} ${now.getDate()} ${h}:${min}${ampm}`;
  el.textContent = str;
}
setInterval(updateMenuTime, 1000);
updateMenuTime();

// Control Center popup logic
const ccIcon = document.getElementById('menu-control');
const ccPopup = document.getElementById('control-center-popup');
let ccOpen = false;

ccIcon.addEventListener('click', e => {
  e.stopPropagation();
  ccOpen = !ccOpen;
  if (ccOpen) {
    // Position below the icon
    const rect = ccIcon.getBoundingClientRect();
    ccPopup.style.display = 'block';
    ccPopup.style.top = (rect.bottom + 8) + 'px';
    ccPopup.style.right = (window.innerWidth - rect.right + 8) + 'px';
    setTimeout(() => ccPopup.classList.add('active'), 10);
  } else {
    ccPopup.style.display = 'none';
    ccPopup.classList.remove('active');
  }
});

document.addEventListener('click', e => {
  if (ccOpen && !ccPopup.contains(e.target) && e.target !== ccIcon) {
    ccPopup.style.display = 'none';
    ccPopup.classList.remove('active');
    ccOpen = false;
  }
});
document.addEventListener('keydown', e => {
  if (ccOpen && e.key === 'Escape') {
    ccPopup.style.display = 'none';
    ccPopup.classList.remove('active');
    ccOpen = false;
  }
});
