  $( ".wb-tabs" ).on( "wb-ready.wb-tabs", function( event ) {
//$(this).removeAttr("role");
            
    $("details").removeAttr("role");
        $("summary").removeAttr("role");  
          $("summary").wrapInner("<span class='tabs'></span>");
      //   $(".tabs").attr("role", "tab");
          
            $(".tgl-panel").attr("role", "presentation");
      });
