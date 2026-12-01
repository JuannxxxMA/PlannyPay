// Registramos el plugin Flip de GSAP
if (typeof gsap !== 'undefined' && typeof Flip !== 'undefined') {
    gsap.registerPlugin(Flip);
}

// Gestor global reutilizable para animaciones con GSAP Flip
window.modalApp = {
    open: function(dialogId, event) {
        const dialog = document.getElementById(dialogId);
        const origin = event.currentTarget; 
        if (!dialog || !origin) return;

        const flipId = 'modal-anim-' + Math.random().toString(36).substring(2, 9);
        dialog.setAttribute('data-flip-id', flipId);
        origin.setAttribute('data-flip-id', flipId);

        const state = Flip.getState(origin);
        dialog.showModal();

        Flip.from(state, {
            targets: dialog,
            scale: true,
            duration: 0.4,
            ease: "power2.out",
            absolute: true
        });
    },

    close: function(dialogId) {
        const dialog = document.getElementById(dialogId);
        if (!dialog) return;

        const flipId = dialog.getAttribute('data-flip-id');
        const origin = document.querySelector(`[data-flip-id="${flipId}"]:not(dialog)`);

        if (!origin) {
            dialog.close();
            return;
        }

        const state = Flip.getState(origin);

        Flip.to(state, {
            targets: dialog,
            scale: true,
            duration: 0.3,
            ease: "power2.inOut",
            onComplete: () => {
                dialog.close();
                dialog.removeAttribute('style');
            }
        });
    }
};