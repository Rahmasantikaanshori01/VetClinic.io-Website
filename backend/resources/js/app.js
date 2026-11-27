// Interactive UI handler for VetClinic.io Frontend Prototype

document.addEventListener('DOMContentLoaded', () => {
    // 1. Password Visibility Toggle
    document.querySelectorAll('.toggle-pwd').forEach(btn => {
        btn.addEventListener('click', () => {
            const wrap = btn.closest('.password-box') || btn.closest('.password');
            if (!wrap) return;
            const input = wrap.querySelector('input');
            if (!input) return;
            if (input.type === 'password') {
                input.type = 'text';
                btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>`;
            } else {
                input.type = 'password';
                btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;
            }
        });
    });

    // 2. Mobile Sidebar Drawer Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const sidebar = document.querySelector('.sidebar');
    const drawerBackdrop = document.querySelector('.drawer-backdrop');

    if (mobileMenuBtn && sidebar) {
        mobileMenuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('open');
            if (drawerBackdrop) drawerBackdrop.classList.toggle('hidden');
        });
    }

    if (drawerBackdrop && sidebar) {
        drawerBackdrop.addEventListener('click', () => {
            sidebar.classList.remove('open');
            drawerBackdrop.classList.add('hidden');
        });
    }

    // 3. Desktop Sidebar Collapse Toggle
    const collapseBtn = document.querySelector('.collapse-btn');
    const appMain = document.querySelector('.app-main');
    if (collapseBtn && sidebar) {
        collapseBtn.addEventListener('click', () => {
            const isCollapsed = sidebar.classList.toggle('is-collapsed');
            if (appMain) {
                appMain.style.paddingLeft = isCollapsed ? '76px' : '250px';
            }
        });
    }

    // 4. Profile Dropdown Toggle
    const profileTrigger = document.querySelector('.top-profile-trigger');
    const profileDropdown = document.querySelector('.dropdown-menu');
    if (profileTrigger && profileDropdown) {
        profileTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            profileDropdown.classList.toggle('hidden');
        });
        document.addEventListener('click', (e) => {
            if (!profileTrigger.contains(e.target) && !profileDropdown.contains(e.target)) {
                profileDropdown.classList.add('hidden');
            }
        });
    }

    // 5. Tabs Component Switcher
    document.querySelectorAll('[data-tabs]').forEach(tabsContainer => {
        const buttons = tabsContainer.querySelectorAll('[data-tab-target]');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetId = btn.getAttribute('data-tab-target');
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const parent = tabsContainer.closest('.tabs-parent') || document;
                parent.querySelectorAll('[data-tab-content]').forEach(content => {
                    content.classList.add('hidden');
                });
                const activeContent = parent.querySelector(`[data-tab-content="${targetId}"]`);
                if (activeContent) activeContent.classList.remove('hidden');
            });
        });
    });

    // 6. Modal Open / Close Handler
    document.querySelectorAll('[data-modal-target]').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const modalId = trigger.getAttribute('data-modal-target');
            const modal = document.getElementById(modalId);
            if (modal) modal.classList.remove('hidden');
        });
    });

    document.querySelectorAll('[data-modal-close]').forEach(closer => {
        closer.addEventListener('click', () => {
            const modal = closer.closest('.modal-backdrop');
            if (modal) modal.classList.add('hidden');
        });
    });

    // 7. Toast Notification Utility
    window.showToast = function(message) {
        let toast = document.querySelector('.toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'toast';
            document.body.appendChild(toast);
        }
        toast.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#62d0a8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span>${message}</span>`;
        toast.classList.remove('hidden');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3200);
    };

    // 8. Stepper Handler (Pemeriksaan Dokter)
    const stepperContainer = document.querySelector('[data-stepper-container]');
    if (stepperContainer) {
        const stepItems = stepperContainer.querySelectorAll('.step-item');
        const stepContents = document.querySelectorAll('[data-step-content]');
        const prevBtn = document.querySelector('[data-step-prev]');
        const nextBtn = document.querySelector('[data-step-next]');
        let currentStep = 1;
        const totalSteps = stepItems.length;

        function updateStep(step) {
            currentStep = step;
            stepItems.forEach((item, index) => {
                const s = index + 1;
                item.classList.remove('active', 'done');
                if (s === currentStep) {
                    item.classList.add('active');
                } else if (s < currentStep) {
                    item.classList.add('done');
                }
            });
            stepContents.forEach(content => {
                const s = parseInt(content.getAttribute('data-step-content'));
                content.classList.toggle('hidden', s !== currentStep);
            });
            if (prevBtn) prevBtn.classList.toggle('hidden', currentStep === 1);
            if (nextBtn) {
                if (currentStep === totalSteps) {
                    nextBtn.textContent = 'Finalisasi Pemeriksaan';
                    nextBtn.setAttribute('data-final-step', 'true');
                } else {
                    nextBtn.textContent = 'Lanjutkan';
                    nextBtn.removeAttribute('data-final-step');
                }
            }
        }

        stepItems.forEach(item => {
            item.addEventListener('click', () => {
                const step = parseInt(item.getAttribute('data-step'));
                if (step) updateStep(step);
            });
        });

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (currentStep < totalSteps) {
                    updateStep(currentStep + 1);
                } else {
                    const confirmModal = document.getElementById('modal-finalisasi');
                    if (confirmModal) confirmModal.classList.remove('hidden');
                    else window.showToast('Pemeriksaan berhasil difinalisasi dan rekam medis dikunci.');
                }
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (currentStep > 1) updateStep(currentStep - 1);
            });
        }
    }

    // 9. QR Scanner Simulation
    const startScanBtn = document.getElementById('btn-start-scan');
    const cameraEl = document.querySelector('.camera');
    const scanResultEl = document.querySelector('.scan-result-body');
    if (startScanBtn && cameraEl) {
        startScanBtn.addEventListener('click', () => {
            cameraEl.classList.add('active');
            startScanBtn.textContent = 'Memindai...';
            startScanBtn.disabled = true;

            setTimeout(() => {
                cameraEl.classList.remove('active');
                startScanBtn.textContent = 'Mulai Scan';
                startScanBtn.disabled = false;
                if (scanResultEl) {
                    scanResultEl.classList.remove('hidden');
                    const emptyState = document.querySelector('.scan-empty');
                    if (emptyState) emptyState.classList.add('hidden');
                }
                window.showToast('Kode QR Pasien "Milo" berhasil terverifikasi!');
            }, 1200);
        });
    }

    // 10. Interactive Anatomical Hotspots
    const hotspots = document.querySelectorAll('.hotspot');
    const selectedAreaTitle = document.getElementById('selected-region-title');
    const regionStatusSelect = document.getElementById('region-status-select');
    if (hotspots.length && selectedAreaTitle) {
        hotspots.forEach(spot => {
            spot.addEventListener('click', () => {
                hotspots.forEach(s => s.classList.remove('active'));
                spot.classList.add('active');
                const region = spot.getAttribute('data-region') || spot.getAttribute('title');
                selectedAreaTitle.textContent = region;
                window.showToast(`Titik anatomi terpilih: ${region}`);
            });
        });
    }

    // 11. Table Search Filter (Client Side Mock)
    const tableSearchInputs = document.querySelectorAll('[data-table-search]');
    tableSearchInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            const tableId = input.getAttribute('data-table-search');
            const targetTable = document.getElementById(tableId) || input.closest('.card')?.querySelector('table');
            if (!targetTable) return;
            const rows = targetTable.querySelectorAll('tbody tr');
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(query) ? '' : 'none';
            });
        });
    });
});
