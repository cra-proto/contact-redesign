  $( ".wb-tabs" ).on( "wb-ready.wb-tabs", function( event ) {
console.log("loaded");
            
    $("details").removeAttr("role");
            $(".tgl-panel").attr("role", "tabpanel");
      });
