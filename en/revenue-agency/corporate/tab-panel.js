  $( ".wb-tabs" ).on( "wb-ready.wb-tabs", function( event ) {
$(this).attr("aria-roledescription": "Tab design");
            
    $("details").removeAttr("role");
      
          
            $(".tgl-panel").attr({
        "role": "tabpanel",
        "aria-roledescription": "Tab panel"
    });
      });
