var slider = document.getElementById('slider'),
    sliderItems = document.getElementById('slides'),
    prev = document.getElementById('prev'),
    next = document.getElementById('next');

function slide(wrapper, items, prev, next) {
  var posX1 = 0,
      posX2 = 0,
      posInitial,
      posFinal,
      threshold = 100,
      slides = items.getElementsByClassName('slide'),
      slidesLength = slides.length,
      slideSize = items.getElementsByClassName('slide')[0].offsetWidth,
      firstSlide = slides[0],
      lastSlide = slides[slidesLength - 1],
      cloneFirst = firstSlide.cloneNode(true),
      cloneLast = lastSlide.cloneNode(true),
      index = 0,
      allowShift = true;
  
    // Clone first and last slide
    items.appendChild(cloneFirst);
    items.insertBefore(cloneLast, firstSlide);
    wrapper.classList.add('loaded');

    // Mouse events
    items.onmousedown = dragStart;

    // Touch events
    items.addEventListener('touchstart', dragStart);
    items.addEventListener('touchend', dragEnd);
    items.addEventListener('touchmove', dragAction);

    // Click events
    prev.addEventListener('click', function () { shiftSlide(-1) });
    next.addEventListener('click', function () { shiftSlide(1) });

    // Transition events
    items.addEventListener('transitionend', checkIndex);

    function dragStart(e) {
        e = e || window.event;
        e.preventDefault();
        posInitial = items.offsetLeft;

        if (e.type == 'touchstart') {
            posX1 = e.touches[0].clientX;
        } else {
            posX1 = e.clientX;
            document.onmouseup = dragEnd;
            document.onmousemove = dragAction;
        }
    }

    function dragAction(e) {
        e = e || window.event;

        if (e.type == 'touchmove') {
            posX2 = posX1 - e.touches[0].clientX;
            posX1 = e.touches[0].clientX;
        } else {
            posX2 = posX1 - e.clientX;
            posX1 = e.clientX;
        }
        items.style.left = (items.offsetLeft - posX2) + "px";
    }

    function dragEnd (e) {
        posFinal = items.offsetLeft;
        if ( posFinal - posInitial < -threshold ) {
            shiftSlide(1, 'drag');
        } else if ( posFinal - posInitial > threshold ) {
            shiftSlide(-1, 'drag');
        } else {
            items.style.left = (posInitial) + "px";
        }

        document.onmouseup = null;
        document.onmousemove = null;
    }

    function shiftSlide(dir, action) {
        items.classList.add('shifting');

        if (allowShift) {
            if (!action) { posInitial = items.offsetLeft; }

            if (dir == 1) {
                items.style.left = (posInitial - slideSize) + "px";
                index++;      
            } else if (dir == -1) {
                items.style.left = (posInitial + slideSize) + "px";
                index--;      
            }
        };

        allowShift = false;
    }

    function checkIndex(){
        items.classList.remove('shifting');

        if (index == -1) {
            items.style.left = -(slidesLength * slideSize) + "px";
            index = slidesLength - 1;
        }

        if (index == slidesLength) {
            items.style.left = -(1 * slideSize) + "px";
            index = 0;
        }

        allowShift = true;
    }
}

slide(slider, sliderItems, prev, next);



// const btn_prev = document.querySelector(".swiper-button-prev");
    // const btn_next = document.querySelector(".swiper-button-next");
    
    // let swiper = document.querySelector(".swiper");
    // let childs = [...document.querySelectorAll(".swipers")];
    // let copia = childs.reverse();
    // let count_child = 0;
    // let translateX_init = 0
    
    // let index = 1;
    // let isClick = false;
    // let timer = 6000;

    // console.log(copia);
    
    // function duplicado(){
    //     copia.forEach(function(item){
    //         let newEl = item.cloneNode(true);
    //         newEl.classList.add("duplicado");
    //         swiper.prepend( newEl );
    //     });
    // }
    
    // function init(){
        
    //     // // Valores inicales para ajustar el slider
    //     // swiper.style.setProperty("--wide_swiper",`${ count_child * 100 }%`);
    //     // swiper.style.setProperty("--translateX",`-${ translateX_init }%`);
        
    // }

    // init();


    // // function reordenar(){
    // //     if( index == count_child ){
    // //         swiper.appendChild( swiper.firstElementChild );
            
    // //         index = count_child;
    // //         console.log( "Total "+index )
    // //     }
    // //     isClick = true;
    // // }

    // // function moveSlide( move ){
    // //     let getTransform = Number( swiper.style.getPropertyValue("--translateX").replace("%",'') );
        
    // //     if( move == "left" ){
    // //         posX = posX - salto;
    // //         swiper.style.setProperty("--translateX", `${ getTransform + salto }%`);
           
    // //         index--;
    // //         console.log( "index moveSlid-- "+index );
    // //     }

    // //     if( move == "right" ){
    // //         posX = salto + posX;
    // //         swiper.style.setProperty("--translateX", `${ getTransform - salto }%`);

    // //         index++;
    // //         console.log( "index moveSlid++ "+index );
    // //     }
    // // }

    // function moveSlide( move = "next" ){
    //     if( isClick ) return;
    //     isClick = true;
    // }

    // btn_prev.addEventListener("click",()=>{
    //     moveSlide("prev");
    // })

    // btn_next.addEventListener("click",()=>{
    //     moveSlide("next");
    // });

    // swiper.addEventListener("pointermove",function(e){
    //     console.log(e)
    // })

    // swiper.addEventListener("mouseenter",function(e){
    //     console.log(e)
    // })