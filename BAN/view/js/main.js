   
   
    /* filter */

   $(function() {

    let filter = $("[data-filter]");

    filter.on("click", function(event) {
        event.preventDefault();

        let cat = $(this).data("filter");

        if(cat == "all") {
            $("[data-cat]").removeClass("hide");
        } else {
            $("[data-cat]").each(function() {

                let itemCat = $(this).data("cat");
    
                if(itemCat != cat) {
                    $(this).addClass("hide");
                } else {
                    $(this).removeClass("hide");
                }
    
            });

        }

    });



        /* modals */


        const modalCall = $("[data-modal]");
        const modalClose = $("[data-close]");


        modalCall.on("click", function(event) {
            event.preventDefault();

            let $this = $(this);
            let modalId = $this.data("modal");

            $(modalId).addClass("show");
            $("body").addClass("no-scrll");

            setTimeout(function() {
                $(modalId).find(".modal-content").css({
                    opacity: 1
                });
            }, 100);
 
            $("#modal-work").slick("setPosition");

        });


        modalClose.on("click", function(event) {
            event.preventDefault();

            let $this = $(this);
            let modalParent = $this.parents(".modal");
            
            modalParent.find(".modal-content").css({
                opacity: 0
            });

            setTimeout(function() {
                modalParent.removeClass("show");
                 $("body").removeClass("no-scrll");
            }, 100);

        });


        $(".modal").on("click", function(event) {
            let $this = $(this)
            $this.find(".modal-content").css({
                opacity: 0
            });

            setTimeout(function() {
                $this.removeClass("show");
                $("body").removeClass("no-scrll");
            }, 100);

        });


        $(".modal-content").on("click", function(event) {
            event.stopPropagation();
        });
   });
