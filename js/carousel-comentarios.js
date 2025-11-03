
export function carousel_comentarios(){
    let slider = document.querySelector('.carousel_comentario');
    let sliderItems = document.querySelector('.swiper');
    let prev = document.querySelector('.swiper-button-prev');
    let next = document.querySelector('.swiper-button-next');
    

    function slide(wrapper, swiper, prev, next) {
        let posX1 = 0;
        let posX2 = 0;
        let posInitial;
        let posFinal;
        let threshold = 100;
        let slides = swiper.getElementsByClassName('slide');
        let slidesLength = slides.length;
        let firstSlide = slides[0];
        let lastSlide = slides[(slidesLength - 1)];
        let cloneFirst = firstSlide.cloneNode(true);
        let cloneLast = lastSlide.cloneNode(true);
        let index = 0;
        let allowShift = true;
        let barra = document.querySelector(".swiper-barra .progress");

        let isHover = false;
        let isDrag = false;
    
        // Clone first and last slide
        swiper.appendChild(cloneFirst);
        swiper.insertBefore(cloneLast, firstSlide);
        // Solo me indica que cargo los dos elementos
        wrapper.classList.add('loaded');

        function init(){
            // El valor length original funciona y no el modificado por eso la variable es slidesLength2
            let slidesLength2 = swiper.getElementsByClassName("slide").length;
            // Ajustando el ancho del contenedor para establecer el ancho correcto de los slides o swiper
            swiper.style.setProperty("--wide_swiper", `${ slidesLength2 * 100 }%` );
            // Moviendo al elemento visible o active a mostrar
            swiper.style.left = `-${ firstSlide.offsetWidth }px`;
        }
        init();
        
        // Cambiando valor por el agregado de elemento y ajusta del contenedor
        let slideSize = swiper.getElementsByClassName('slide')[0].offsetWidth;

        // Atributos para la barra de progreso
        let slidesInit = swiper.getElementsByClassName("slide")[0];
        
        
        // Cambie la propied right a left y antes el valor era negativo.
        barra.style.transition = "left 0.3s ease-in-out";

        


        // Click events
        prev.addEventListener('click', function () { shiftSlide(-1) });
        next.addEventListener('click', function () { shiftSlide(1) });

        // Transition events
        swiper.addEventListener('transitionend', checkIndex);

        function dragStart (e) {
            
            e = e || window.event;
            e.preventDefault();
            posInitial = swiper.offsetLeft;

            if (e.type == 'touchstart') {
                posX1 = e.touches[0].clientX;
            } else {
                posX1 = e.clientX;
                document.onmouseup = dragEnd;
                document.onmousemove = dragAction;
            }
        }

        function dragAction(e) {
            isHover = true;
            clearInterval( play );

            e = e || window.event;

            if (e.type == 'touchmove') {
                posX2 = posX1 - e.touches[0].clientX;
                posX1 = e.touches[0].clientX;
            } else {
                posX2 = posX1 - e.clientX;
                posX1 = e.clientX;
            }
            swiper.style.left = (swiper.offsetLeft - posX2) + "px";
        }

        function dragEnd (e) {
            posFinal = swiper.offsetLeft;
            
            if ( posFinal - posInitial < -threshold ) {
                shiftSlide( 1, 'drag' );
            } else if ( posFinal - posInitial > threshold ) {
                shiftSlide( -1, 'drag' );
            } else {
                swiper.style.left = (posInitial) + "px";
            }

            document.onmouseup = null;
            document.onmousemove = null;

            isHover = true;
            clearInterval( play );
            //console.log("detenido por el evento de arrastre")

        }

        function shiftSlide(dir, action) {
            swiper.classList.add('shifting');

            if ( allowShift ) {
                if (!action) { posInitial = swiper.offsetLeft; }

                if (dir == 1) {
                    swiper.style.left = (posInitial - slideSize) + "px";
                    index++;      

                    progressBar(1);
                    
                } else if (dir == -1) {
                    swiper.style.left = (posInitial + slideSize) + "px";
                    index--;

                    progressBar(-1);  
                }
            };

            allowShift = false;
        }

        function checkIndex(){
            swiper.classList.remove('shifting');

            if ( index == -1 ) {
                swiper.style.left = -(slidesLength * slideSize) + "px";
                index = slidesLength - 1;
            }

            if ( index == slidesLength ) {
                swiper.style.left = -( 1 * slideSize ) + "px";
                index = 0;
            }

            allowShift = true;
        }

        // Funcion para ajustar la barra
        let n = 1;
        let t = false;
        let interval = 0;
        
        function progressBar(dir){

            if( !dir && !t){
                t = true;
                interval = 100 / slidesLength;
            }

            if( n == 1 && !dir){
                barra.style.left = `${interval}%`;
            }

            if( dir == 1 ){
                if( n >= 1 && n < slidesLength ){
                    n++;
                    barra.style.left = `${n * interval}%`;
                }else{
                    n = 1;
                    barra.style.left = `${n * interval}%`;
                }
            }

            if( dir == -1 ){
                if( n <= 1 ){
                    barra.style.left = `100%`;
                    n = slidesLength;
                }else{
                    n--;
                    barra.style.left = `${n * interval}%`;
                }
            }

        }

        progressBar();

        // Funciones de auto-reproduccion de slider
        let play;

        function autoPlay(){
            play = setInterval(function(){
                if( isHover ){
                    clearInterval( play );
                    //console.log("stopped");
                }

                if( !isHover ){
                    shiftSlide(1);
                    //console.log("runing");
                }
                
            },5000);
        }

        autoPlay();

         // Mouse events
         swiper.onmousedown = dragStart;

         // Touch events
         swiper.addEventListener('touchstart', dragStart);
         swiper.addEventListener('touchend', dragEnd);
         swiper.addEventListener('touchmove', dragAction);

        wrapper.addEventListener("mouseenter",function(){
            clearInterval( play );
            if( !isHover ) isHover = true;
            //console.log("detendido por mouse encima")
        });

        wrapper.addEventListener("mouseleave",function(){
            setTimeout(function(){
                if( isHover ){
                    isHover = false;
                    //console.log("leave")
                    autoPlay();
                }
            },2000);
        });

        wrapper.addEventListener("mouseup",function(e){
            isHover = true;
            clearInterval( play );
            //console.log("Tengo mouse encima y debe detenerse")
        });

        document.addEventListener("visibilitychange",function(e){
            //console.log(e)
            if (document.visibilityState === "visible") {
                
                setTimeout(()=>{
                    if( isHover ){
                        isHover = false;
                        autoPlay();
                        //console.log("I'm back")
                    }
                },3000);
              } else {
                isHover = true;
                clearInterval( play );
                //console.log("fuera de foco")
              }
        });

        let isResize = false;
        window.addEventListener("resize",function(){
            isHover = true;
            clearInterval( play );
            isResize = true;

            setTimeout(function(){
                if( isResize ){
                    isResize = false;
                    swiper.style.left = `-${ swiper.getElementsByClassName('slide')[0].offsetWidth }px`;
                    slideSize = swiper.getElementsByClassName('slide')[0].offsetWidth;
                }
            }, 2000)
        })

    }

    slide( slider, sliderItems, prev, next );

}