  $( ".wb-tabs" ).on( "wb-ready.wb-tabs", function( event ) {

            
    $("details").removeAttr("role");
            $(".tgl-panel").attr("role", "tabpanel");
      });
