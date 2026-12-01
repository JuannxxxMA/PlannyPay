export class PrettyModal {
    constructor() {
        console.log("El archivo funciona");
        this.injectStyles()
    }
    open(dialogId, event) {
        console.log("intenta abrir");
        const dialog= document.getElementById(dialogId);
        const origin = event.currentTarget;
        if (!dialog || !origin) return;

        /*Genra un id unico para que GSAP identifique el origen y el destino*/
        const randomId = Math.random().toString(36).substring(2, 9);
        dialog.setAttribute('data-flip-id', randomId);
        origin.setAttribute('data-flip-id', randomId);
            
        /*Obetenr el cuador de dialogo de forma nativa*/
        const originState = Flip.getState(origin);

        /*se abre el dialogo nativo */
        dialog.showModal();

        /*Aplicar la animcaion de GSAP Flip*/
        Flip.from(originState, {
            targets: dialog,
            scale: true,
            duration: 0.4,
            ease: "power2.out",
            toggleClass: 'pretty-modal-opening'
        });
    }

    close(dialogId) {
        const dialog = document.getElementById(dialogId);
        if (!dialog) return;

        const originId = dialog.getAttribute('data-flip-id');
        const origin = document.querySelector(`[data-flip-id="${originId}"]:not(dialog)`);

        if (!origin) {
             dialog.close();
             return;
         }

        const originState = Flip.getState(origin);

        /*Anima el cierre de vuelta hacia el boton de origen*/
        Flip.to(originState, {
            targets: dialog,
            scale: true,
             duration: 0.7,
             ease: "power2.inOut",
             toggleClass: 'pretty-modal-closing',
            onComplete: () => {
                dialog.close();
                dialog.removeAttribute('style');
            }
        });
    }

    injectStyles() {
        if (document.getElementById('pretty-modal-styles')) return;

        const styles = `
            .pretty-modal-opening {
                animation: pretty-modal-opening 500ms cubic-bezier(.56,.27,0,1);
            }

            @keyframes pretty-modal-opening {
                from { opacity: 0; filter: blur(8px); } 
                to { opacity: 1; filter: blur(0px); }
            }

            .pretty-modal-closing {
                animation: 
                    pretty-modal-closing-border-radius 500ms cubic-bezier(.56,.27,0,1), 
                    pretty-modal-closing-blur 500ms cubic-bezier(.37,.35,0,1), 
                    pretty-modal-closing-fade 700ms cubic-bezier(.56,.27,0,1)
                ;
            }
            
            @keyframes pretty-modal-closing-border-radius {
                to { border-radius: 400px; }
            }

            @keyframes pretty-modal-closing-blur {
                0% { filter: blur(0); } 
                100% { filter: blur(32px); }
            }

            @keyframes pretty-modal-closing-fade {
                from { opacity: 1; } 
                to { opacity: 0; }
            }
        `;

        const styleSheet = document.createElement('style');
        styleSheet.id = 'pretty-modal-styles';
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }
}