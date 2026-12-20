function formatMoney(amount) {
  return `${Math.round(amount).toLocaleString('fr-FR')} $`;
}

export function createHud({
  npcs,
  onTransfer,
  onResetWallet,
  onAdminUpdateProfile,
  onAdminAddOffer,
  onAdminDeleteOffer,
  onAdminNpcTransfer,
  onTriggerNpc,
  onTriggerEst
}) {
  const startOverlay = document.getElementById('start-overlay');
  const startBtn = document.getElementById('start-btn');
  const hudEl = document.getElementById('hud');
  const playerBalanceEl = document.getElementById('player-balance');
  const openTransferBtn = document.getElementById('open-transfer-btn');
  const openCharAdminBtn = document.getElementById('open-char-admin-btn');
  const resetWalletBtn = document.getElementById('reset-wallet-btn');
  const inventoryPanel = document.getElementById('inventory-panel');
  const inventoryListEl = document.getElementById('inventory-list');
  const interactNpcBtn = document.getElementById('interact-npc-btn');
  const interactNpcText = document.getElementById('interact-npc-text');
  const interactEstBtn = document.getElementById('interact-est-btn');
  const interactEstText = document.getElementById('interact-est-text');
  const mobileInteractBtn = document.getElementById('mobile-interact-btn');
  const toastEl = document.getElementById('toast');

  // Dialogue
  const dialogueBox = document.getElementById('dialogue-box');
  const dialogueName = document.getElementById('dialogue-name');
  const dialogueRole = document.getElementById('dialogue-role');
  const dialogueNpcBalance = document.getElementById('dialogue-npc-balance');
  const dialogueOpenAdmin = document.getElementById('dialogue-open-admin');
  const dialogueText = document.getElementById('dialogue-text');
  const dialogueChoices = document.getElementById('dialogue-choices');
  const dialogueClose = document.getElementById('dialogue-close');
  const directAmountInput = document.getElementById('direct-amount-input');
  const directSendBtn = document.getElementById('direct-send-btn');

  // Shop / Establishment
  const shopBox = document.getElementById('shop-box');
  const shopName = document.getElementById('shop-name');
  const shopCategory = document.getElementById('shop-category');
  const shopDesc = document.getElementById('shop-desc');
  const shopServices = document.getElementById('shop-services');
  const shopProducts = document.getElementById('shop-products');
  const shopClose = document.getElementById('shop-close');
  const estSearchInput = document.getElementById('est-search-input');

  // Transfer modal
  const transferModal = document.getElementById('transfer-modal');
  const transferModalClose = document.getElementById('transfer-modal-close');
  const modalPlayerBalance = document.getElementById('modal-player-balance');
  const transferTargetSelect = document.getElementById('transfer-target');
  const transferAmountInput = document.getElementById('transfer-amount');
  const transferSubmitBtn = document.getElementById('transfer-submit-btn');
  const allBalancesList = document.getElementById('all-balances-list');
  const txHistoryList = document.getElementById('tx-history-list');

  // Per-Character Admin modal
  const charAdminModal = document.getElementById('char-admin-modal');
  const charAdminClose = document.getElementById('char-admin-close');
  const adminCharSelect = document.getElementById('admin-char-select');
  const adminCharBalance = document.getElementById('admin-char-balance');
  const adminCharStatus = document.getElementById('admin-char-status');
  const adminCharGreeting = document.getElementById('admin-char-greeting');
  const adminSaveProfile = document.getElementById('admin-save-profile');
  const adminOffersList = document.getElementById('admin-offers-list');
  const adminNewOfferName = document.getElementById('admin-new-offer-name');
  const adminNewOfferPrice = document.getElementById('admin-new-offer-price');
  const adminAddOfferBtn = document.getElementById('admin-add-offer-btn');
  const adminSendTo = document.getElementById('admin-send-to');
  const adminSendAmount = document.getElementById('admin-send-amount');
  const adminSendBtn = document.getElementById('admin-send-btn');

  const timeToggleBtn = document.getElementById('time-toggle-btn');
  const mapStyleBtn = document.getElementById('map-style-btn');
  const gpsCoordsEl = document.getElementById('gps-coords');
  const teleportContainer = document.getElementById('teleport-buttons');
  const minimapCanvas = document.getElementById('minimap');
  const minimapCtx = minimapCanvas.getContext('2d');

  let toastTimer = null;
  let dialogueOpen = false;
  let shopOpen = false;
  let modalOpen = false;
  let adminOpen = false;
  let currentNpcId = null;
  let latestState = null;

  for (const npc of npcs) {
    const opt1 = document.createElement('option');
    opt1.value = npc.id;
    opt1.textContent = `${npc.name} (${npc.role})`;
    transferTargetSelect.appendChild(opt1);

    const opt2 = document.createElement('option');
    opt2.value = npc.id;
    opt2.textContent = `${npc.name}`;
    adminCharSelect.appendChild(opt2);
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add('hidden');
    }, 3200);
  }

  function renderAdminPanel(state) {
    if (!state) return;
    const selectedId = adminCharSelect.value || npcs[0].id;
    const profile = state.npcProfiles[selectedId];
    if (!profile) return;

    adminCharBalance.textContent = formatMoney(state.npcBalances[selectedId] ?? 10000);
    adminCharStatus.value = profile.status || 'Ouvert';
    adminCharGreeting.value = profile.greeting || '';

    adminOffersList.innerHTML = '';
    for (const offer of profile.offers || []) {
      const row = document.createElement('div');
      row.className = 'balance-item';
      const left = document.createElement('span');
      left.textContent = `${offer.name} — ${offer.price} $`;
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'del-offer-btn';
      del.textContent = 'Supprimer';
      del.addEventListener('click', () => onAdminDeleteOffer(selectedId, offer.id));
      row.append(left, del);
      adminOffersList.appendChild(row);
    }

    adminSendTo.innerHTML = '';
    const playerOpt = document.createElement('option');
    playerOpt.value = '__PLAYER__';
    playerOpt.textContent = 'Moi (Joueur principal)';
    adminSendTo.appendChild(playerOpt);
    for (const other of npcs) {
      if (other.id === selectedId) continue;
      const opt = document.createElement('option');
      opt.value = other.id;
      opt.textContent = other.name;
      adminSendTo.appendChild(opt);
    }
  }

  function updateEconomyUI(state) {
    latestState = state;
    const balText = formatMoney(state.playerBalance);
    playerBalanceEl.textContent = balText;
    modalPlayerBalance.textContent = balText;

    if (currentNpcId) {
      dialogueNpcBalance.textContent = formatMoney(state.npcBalances[currentNpcId] ?? 10000);
    }

    if (state.inventory.length > 0) {
      inventoryPanel.classList.remove('hidden');
      inventoryListEl.innerHTML = '';
      for (const item of state.inventory.slice(-6)) {
        const span = document.createElement('span');
        span.className = 'pill pill-item';
        span.textContent = item;
        inventoryListEl.appendChild(span);
      }
    } else {
      inventoryPanel.classList.add('hidden');
    }

    allBalancesList.innerHTML = '';
    for (const npc of npcs) {
      const row = document.createElement('div');
      row.className = 'balance-item';
      row.innerHTML = `<span><strong>${npc.name}</strong></span><span>${formatMoney(
        state.npcBalances[npc.id] ?? 10000
      )}</span>`;
      allBalancesList.appendChild(row);
    }

    txHistoryList.innerHTML = '';
    if (state.history.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'history-item';
      empty.textContent = 'Aucune transaction pour le moment.';
      txHistoryList.appendChild(empty);
    } else {
      for (const tx of state.history.slice(0, 6)) {
        const row = document.createElement('div');
        row.className = 'history-item';
        row.textContent = tx;
        txHistoryList.appendChild(row);
      }
    }

    if (adminOpen) {
      renderAdminPanel(state);
    }
  }

  function setPrompts({ npcLabel, estLabel }) {
    const blocked = dialogueOpen || modalOpen || shopOpen || adminOpen;
    if (!blocked && npcLabel) {
      interactNpcText.textContent = npcLabel;
      interactNpcBtn.classList.remove('hidden');
    } else {
      interactNpcBtn.classList.add('hidden');
    }

    if (!blocked && estLabel) {
      interactEstText.textContent = estLabel;
      interactEstBtn.classList.remove('hidden');
    } else {
      interactEstBtn.classList.add('hidden');
    }

    const primaryMobile = npcLabel || estLabel;
    if (!blocked && primaryMobile) {
      mobileInteractBtn.textContent = primaryMobile;
      mobileInteractBtn.classList.remove('hidden');
    } else {
      mobileInteractBtn.classList.add('hidden');
    }
  }

  interactNpcBtn.addEventListener('click', () => onTriggerNpc());
  interactEstBtn.addEventListener('click', () => onTriggerEst());

  function closeDialogue() {
    dialogueOpen = false;
    currentNpcId = null;
    dialogueBox.classList.add('hidden');
  }

  function closeShop() {
    shopOpen = false;
    shopBox.classList.add('hidden');
  }

  function closeAdmin() {
    adminOpen = false;
    charAdminModal.classList.add('hidden');
  }

  function openCharAdmin(npcId) {
    closeDialogue();
    closeShop();
    modalOpen = false;
    transferModal.classList.add('hidden');
    adminOpen = true;
    setPrompts({ npcLabel: null, estLabel: null });
    if (npcId) adminCharSelect.value = npcId;
    renderAdminPanel(latestState);
    charAdminModal.classList.remove('hidden');
  }

  function openDialogue(npc, state, actions) {
    closeShop();
    dialogueOpen = true;
    currentNpcId = npc.id;
    setPrompts({ npcLabel: null, estLabel: null });
    const profile = state.npcProfiles[npc.id] || npc;

    dialogueBox.classList.remove('hidden');
    dialogueName.textContent = profile.name;
    dialogueRole.textContent = `${profile.role} • Statut : ${profile.status}`;
    dialogueNpcBalance.textContent = formatMoney(state.npcBalances[npc.id] ?? 10000);
    dialogueText.textContent = profile.greeting;
    dialogueChoices.innerHTML = '';

    if (profile.status === 'En pause') {
      const pausedNote = document.createElement('div');
      pausedNote.className = 'history-item';
      pausedNote.textContent = 'Ce personnage est actuellement en pause (modifiable via son Admin).';
      dialogueChoices.appendChild(pausedNote);
    } else {
      for (const offer of profile.offers || []) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.textContent = `🛒 ${offer.name} — ${offer.price} $`;
        btn.addEventListener('click', () => {
          actions.buyItem(npc.id, offer.name, offer.price);
        });
        dialogueChoices.appendChild(btn);
      }
    }
  }

  function openShop(est, onBuyFromEstablishment) {
    closeDialogue();
    shopOpen = true;
    setPrompts({ npcLabel: null, estLabel: null });
    shopName.textContent = est.name;
    shopCategory.textContent = `${est.category} • Mellita, Kerkennah`;
    shopDesc.textContent = est.description;

    shopServices.innerHTML = '';
    for (const srv of est.services || []) {
      const pill = document.createElement('span');
      pill.className = 'pill';
      pill.textContent = srv;
      shopServices.appendChild(pill);
    }

    shopProducts.innerHTML = '';
    for (const prod of est.products || []) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.textContent = `🛒 ${prod.name} — ${prod.price} $`;
      btn.addEventListener('click', () => {
        onBuyFromEstablishment(est, prod);
      });
      shopProducts.appendChild(btn);
    }
    shopBox.classList.remove('hidden');
  }

  dialogueClose.addEventListener('click', closeDialogue);
  dialogueOpenAdmin.addEventListener('click', () => openCharAdmin(currentNpcId));
  shopClose.addEventListener('click', closeShop);
  charAdminClose.addEventListener('click', closeAdmin);

  openCharAdminBtn.addEventListener('click', () => openCharAdmin(adminCharSelect.value || npcs[0].id));
  adminCharSelect.addEventListener('change', () => renderAdminPanel(latestState));

  adminSaveProfile.addEventListener('click', () => {
    onAdminUpdateProfile(adminCharSelect.value, {
      status: adminCharStatus.value,
      greeting: adminCharGreeting.value.trim()
    });
  });

  adminAddOfferBtn.addEventListener('click', () => {
    const name = adminNewOfferName.value.trim();
    const price = Number(adminNewOfferPrice.value);
    if (!name || !price || price <= 0) return;
    onAdminAddOffer(adminCharSelect.value, name, price);
    adminNewOfferName.value = '';
  });

  adminSendBtn.addEventListener('click', () => {
    const fromId = adminCharSelect.value;
    const toId = adminSendTo.value;
    const amt = Number(adminSendAmount.value);
    onAdminNpcTransfer(fromId, toId, amt);
  });

  directSendBtn.addEventListener('click', () => {
    if (!currentNpcId) return;
    onTransfer(currentNpcId, Number(directAmountInput.value));
  });

  document.querySelectorAll('.quick-amt').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!currentNpcId) return;
      onTransfer(currentNpcId, Number(btn.getAttribute('data-amt')));
    });
  });

  openTransferBtn.addEventListener('click', () => {
    closeDialogue();
    closeShop();
    closeAdmin();
    modalOpen = true;
    setPrompts({ npcLabel: null, estLabel: null });
    transferModal.classList.remove('hidden');
  });

  transferModalClose.addEventListener('click', () => {
    modalOpen = false;
    transferModal.classList.add('hidden');
  });

  transferSubmitBtn.addEventListener('click', () => {
    onTransfer(transferTargetSelect.value, Number(transferAmountInput.value));
  });

  resetWalletBtn.addEventListener('click', () => onResetWallet());

  // Mobile virtual joystick
  const joystickZone = document.getElementById('joystick-zone');
  const joystickKnob = document.getElementById('joystick-knob');
  const joystickVec = { x: 0, y: 0 };
  let activeTouchId = null;

  function updateJoystick(clientX, clientY) {
    const rect = joystickZone.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.36;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    joystickKnob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    joystickVec.x = dx / maxR;
    joystickVec.y = dy / maxR;
  }

  function resetJoystick() {
    activeTouchId = null;
    joystickVec.x = 0;
    joystickVec.y = 0;
    joystickKnob.style.transform = 'translate(-50%, -50%)';
  }

  joystickZone.addEventListener('touchstart', (e) => {
    const t = e.changedTouches[0];
    activeTouchId = t.identifier;
    updateJoystick(t.clientX, t.clientY);
  });
  joystickZone.addEventListener('touchmove', (e) => {
    for (const t of e.changedTouches) {
      if (t.identifier === activeTouchId) updateJoystick(t.clientX, t.clientY);
    }
  });
  joystickZone.addEventListener('touchend', resetJoystick);
  joystickZone.addEventListener('touchcancel', resetJoystick);

  function drawMinimap(playerPos, npcList) {
    const w = minimapCanvas.width;
    const h = minimapCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const mapScale = 0.16;

    minimapCtx.clearRect(0, 0, w, h);
    minimapCtx.fillStyle = '#d9cfa8';
    minimapCtx.fillRect(0, 0, w, h);

    minimapCtx.strokeStyle = 'rgba(7, 91, 103, 0.14)';
    minimapCtx.lineWidth = 1;
    minimapCtx.beginPath();
    minimapCtx.moveTo(cx, 0);
    minimapCtx.lineTo(cx, h);
    minimapCtx.moveTo(0, cy);
    minimapCtx.lineTo(w, cy);
    minimapCtx.stroke();

    for (const npc of npcList) {
      minimapCtx.fillStyle = '#f59e0b';
      minimapCtx.beginPath();
      minimapCtx.arc(cx + npc.position.x * mapScale, cy + npc.position.z * mapScale, 4, 0, Math.PI * 2);
      minimapCtx.fill();
    }

    minimapCtx.fillStyle = '#075b67';
    minimapCtx.strokeStyle = '#ffffff';
    minimapCtx.lineWidth = 2;
    minimapCtx.beginPath();
    minimapCtx.arc(cx + playerPos.x * mapScale, cy + playerPos.z * mapScale, 4.5, 0, Math.PI * 2);
    minimapCtx.fill();
    minimapCtx.stroke();
  }

  return {
    startOverlay,
    startBtn,
    hudEl,
    mobileInteractBtn,
    timeToggleBtn,
    mapStyleBtn,
    gpsCoordsEl,
    teleportContainer,
    estSearchInput,
    joystickVec,
    isUiBlocking: () => dialogueOpen || modalOpen || shopOpen || adminOpen,
    showToast,
    updateEconomyUI,
    setPrompts,
    openDialogue,
    closeDialogue,
    openShop,
    closeShop,
    closeAdmin,
    drawMinimap
  };
}
