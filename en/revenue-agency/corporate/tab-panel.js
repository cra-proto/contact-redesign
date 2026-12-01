/*  $( ".wb-tabs" ).on( "wb-ready.wb-tabs", function( event ) {
$(this).attr({"role": "list", "aria-roledescription": "Tabs"});
            
    $("details").removeAttr("role");
      $("summary").attr({
        "role": "listitem",
        "aria-roledescription": "Tab X of 3 selected"
    });
          
            $(".tgl-panel").attr({
        "role": "presentation", "aria-label": "Tab panel"
    });
      });*/
 $( ".wb-tabs" ).on( "wb-ready.wb-tabs", function( event ) {
  $(".tgl-panel").attr({
        "role": "presentation", "aria-label": "Tab panel"
    });
 });
