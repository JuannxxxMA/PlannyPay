// Registramos el plugin Flip de GSAP
if (typeof gsap !== 'undefined' && typeof Flip !== 'undefined') {
    gsap.registerPlugin(Flip);
}

// Gestor global reutilizable para animaciones con GSAP Flip
window.modalApp = {
    open: function(dialogId, event) {
        const dialog = document.getElementById(dialogId);
        if (!dialog) return;

        const origin = event && event.currentTarget ? event.currentTarget : null;

        // Si no hay GSAP/Flip o no hay elemento de origen, abre el modal directamente
        if (typeof gsap === 'undefined' || typeof Flip === 'undefined' || !origin) {
            if (!dialog.open) dialog.showModal();
            return;
        }

        try {
            const flipId = 'modal-anim-' + Math.random().toString(36).substring(2, 9);
            dialog.setAttribute('data-flip-id', flipId);
            origin.setAttribute('data-flip-id', flipId);

            const state = Flip.getState(origin);
            if (!dialog.open) dialog.showModal();

            Flip.from(state, {
                targets: dialog,
                scale: true,
                duration: 0.4,
                ease: "power2.out",
                absolute: true
            });
        } catch (err) {
            // Respaldo: si Flip falla por algún motivo, igual muestra el modal
            if (!dialog.open) dialog.showModal();
        }
    },

    close: function(dialogId) {
        const dialog = document.getElementById(dialogId);
        if (!dialog) return;

        const flipId = dialog.getAttribute('data-flip-id');
        const origin = flipId
            ? document.querySelector(`[data-flip-id="${flipId}"]:not(dialog)`)
            : null;

        if (typeof gsap === 'undefined' || typeof Flip === 'undefined' || !origin) {
            dialog.close();
            return;
        }

        try {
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
        } catch (err) {
            dialog.close();
            dialog.removeAttribute('style');
        }
    }
};