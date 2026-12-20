// Bootstrap v5.3.3 (bundle oficial) via CDN — antes estava embutido aqui
(function(){var b=document.createElement("script");b.src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js";b.crossOrigin="anonymous";document.head.appendChild(b);})();
;

;
function obterDataFormatada() {
					var data = new Date();
					var dia = formatarNumero(data.getDate());
					var mes = formatarNumero(data.getMonth() + 1);
					var ano = data.getFullYear();
					var dataFormatada = mes + '/' + dia + '/' + ano;
					return dataFormatada;
				}
				function formatarNumero(numero) {
					return numero < 10 ? '0' + numero : numero;
				}
				document.querySelector('.data_atual').innerHTML = obterDataFormatada();

;
// Altere delaySeconds abaixo para definir o tempo em segundos.
const delayAtivo = true;
if (delayAtivo) setInterval(() => {
					const esconderDiv2 = document.querySelector('.esconder ');
					const fbComments = document.querySelector('#fb-comments');
					const footerInit = document.querySelector('#footer-init');
					if (esconderDiv2 && fbComments) {
						if (window.getComputedStyle(esconderDiv2).display !== 'none') {
							fbComments.style.display = 'none';
							// footerInit.style.display = 'none';
						}
					}
				}, 500);

;
if (delayAtivo) document.addEventListener("DOMContentLoaded", function () {
    var delaySeconds = 3735; // tempo do display

    function startReveal() {
        var player = document.querySelector("vturb-smartplayer");

        if (!player) {
            console.log("Aguardando VTurb...");
            setTimeout(startReveal, 500);
            return;
        }

        console.log("VTurb encontrado");

        player.addEventListener("player:ready", function () {
            console.log("Player ready");

            player.displayHiddenElements(delaySeconds, [".esconder"], {
                persist: true
            });

            var checkInterval = setInterval(function () {
                var target = document.querySelector(".esconder");

                if (target && window.getComputedStyle(target).display !== "none") {
                    clearInterval(checkInterval);
                    console.log("DTC abriu");

                    var scrollTarget = document.querySelector("#scrolldown");
                    if (scrollTarget) {
                        scrollTarget.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });
                    }

                    target.querySelectorAll(".countdown").forEach(function (countdownEl) {
                        var desiredValue = parseInt(countdownEl.textContent.trim().match(/\d+/)[0], 10);

                        var decrementTimer = setInterval(function () {
                            if (desiredValue > 48) {
                                desiredValue = Math.max(desiredValue - 6, 48);
                                countdownEl.textContent = desiredValue;
                            } else {
                                clearInterval(decrementTimer);
                            }
                        }, 8000);
                    });
                }
            }, 500);
        });
    }

    startReveal();
});

