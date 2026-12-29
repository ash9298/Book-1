function validationButton(ValidateButton) {
    if (document.getElementById(ValidateButton).disabled == true) {
        document.getElementById(ValidateButton).disabled = false;
        $('#' + ValidateButton).css('cursor', 'pointer');
        $('#' + ValidateButton).css('pointer-events', 'initial');
    }
}


function dragdrop(box, text) {
    $('#' + box).droppable({
        accept: "#" + text,
        tolerance: 'touch',
        drop: function (event, ui) {
            $('.input1').css({
                'border': '0px solid red',
                'background-color': 'transparent',
            });

            $(this)
                .css({
                    "border": "0px solid red",
                    "text-align": "center"
                })
            $('#' + text).css('color', '#009c4c');
            $('#' + text).css('cursor', 'default');
            var $this = $(this);
            ui.draggable.position({
                my: "center",
                at: "center",
                of: $this,
                using: function (pos) {
                    $(this).animate(pos, 200, "linear");
                }
            });

        }
    });

    $('#' + text).draggable({
        revert: 'invalid',
        start: function (event, ui) {
            $('.input1').css({
                'border': '1px solid gray', 'border-radius': '5px'
            });
        },
        stop: function () {
            $('.input1').css({
                'border': '0px solid red',
                'border-radius': '0',
            });
            $(this).draggable('option', 'revert', 'invalid');
        }
    });
}

/*function dragdrop(box, text, btn_id) // function for anywhere draggable
{	
    $('#'+box).droppable({
        accept: ".text",
		tolerance: 'touch',
		greedy:true,
		//addClasses: true,
		//disable:true,
        drop: function(event, ui) {
				validationButton(btn_id);	
				$('.input1').css({
				'border':'0px solid red',
				'background-color':'transparent',
			});
		var id=$(ui.draggable).attr('id');//get id name
			
		var objlist ={TextID: id, BoxID: box};
			list1.push(objlist);
			$(this)
                .css({
                    "border": "0px solid red",
                    "text-align": "center"
                });
			$('#'+id).css('color','black');
            $('#'+id).css('cursor','default');
			var $this = $(this);
			//var gr= $(this).droppable( "option", "greedy" );
			var gr=$(this).droppable("option","greedy");
			if(gr===true)
				{
					//$(this).droppable( "disable" );
					$(this).droppable( "option", "disabled", true );					
				}
			
			sessionStorage.setItem('listitem',JSON.stringify(list1));
			ui.draggable.position({
			  my: "center",
			  at: "center",
			  of: $this,
			  using: function(pos) {
				$(this).animate(pos, 200, "linear");
			  }
			});	
        }       
    });

$('#'+text).draggable({
        revert: 'invalid',
		start: function(event, ui) {
        $('.input1').css({
		'border':'1px solid gray','border-radius':'5px'
		});
		},
        stop: function() {
        $('.input1').css({
		'border':'0px solid red',
		'border-radius':'0',
		'top':'+top+2px'
		});
            $(this).draggable('option', 'revert', 'invalid');
        }
    });
}*/

//input type question's functions start
function ShowAnswerInputFieldFunc(listjson, ValidateButton) {
    for (var i = 0; i < listjson.length; i++) {
        $('#' + listjson[i].ID).val(listjson[i].Value);
        $('#' + listjson[i].ID).addClass('rightans');
        document.getElementById(listjson[i].ID).disabled = true;
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

//function ValidateInputFieldFunc(listjson, ValidateButton) {
//    for (var i = 0; i < listjson.length; i++) {
//        if ($('#' + listjson[i].ID).val().toLowerCase() == listjson[i].Value.toLowerCase()) {
//            $('#' + listjson[i].ID).addClass('rightans');
//        }
//        else {
//            $('#' + listjson[i].ID).addClass('wrongans');
//        }

//        document.getElementById(listjson[i].ID).disabled = true;
//    }
//    document.getElementById(ValidateButton).disabled = true;
//    $('#' + ValidateButton).css('cursor', 'not-allowed');
//    $('#' + ValidateButton).css('pointer-events', 'none');
//}

//function ValidateInputFieldCaseSensitiveFunc(listjson, ValidateButton) {
//    for (var i = 0; i < listjson.length; i++) {
//        if ($('#' + listjson[i].ID).val() == listjson[i].Value) {
//            $('#' + listjson[i].ID).addClass('rightans');
//        }
//        else {
//            $('#' + listjson[i].ID).addClass('wrongans');
//        }

//        document.getElementById(listjson[i].ID).disabled = true;
//    }
//    document.getElementById(ValidateButton).disabled = true;
//    $('#' + ValidateButton).css('cursor', 'not-allowed');
//    $('#' + ValidateButton).css('pointer-events', 'none');
//}

//input field validation function with multiple white spaces ignorance.
function ValidateInputFieldFunc(listjson, ValidateButton) {
    for (var i = 0; i < listjson.length; i++) {
        var string = $('#' + listjson[i].ID).val();
        string = string.replace(/\s\s+/g, ' ');
        string = string.trim();

        if (string.toLowerCase() == listjson[i].Value.toLowerCase()) {
            $('#' + listjson[i].ID).addClass('rightans');
        }
        else {
            $('#' + listjson[i].ID).addClass('wrongans');
        }

        document.getElementById(listjson[i].ID).disabled = true;
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function ValidateInputFieldCaseSensitiveFunc(listjson, ValidateButton) {
    for (var i = 0; i < listjson.length; i++) {
        var string = $('#' + listjson[i].ID).val();
        string = string.replace(/\s\s+/g, ' ');
        string = string.trim();

        if (string == listjson[i].Value) {
            $('#' + listjson[i].ID).addClass('rightans');
        }
        else {
            $('#' + listjson[i].ID).addClass('wrongans');
        }

        document.getElementById(listjson[i].ID).disabled = true;
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}



function RefresInputFieldFunc(listjson, ValidateButton) {
    for (var i = 0; i < listjson.length; i++) {
        $('#' + listjson[i].ID).val("");
        if ($('#' + listjson[i].ID).hasClass('rightans')) {
            $('#' + listjson[i].ID).removeClass('rightans');
        }
        if ($('#' + listjson[i].ID).hasClass('wrongans')) {
            $('#' + listjson[i].ID).removeClass('wrongans');
        }
        document.getElementById(listjson[i].ID).disabled = false;
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
    //document.getElementById(ValidateButton).disabled = false;
    //$('#'+ValidateButton).css('cursor','pointer');
    //$('#'+ValidateButton).css('pointer-events','initial');
}
//input type question's functions end



//circle only one option type question's functions start
function ShowAnswerCircleAnOption(IDOption, ValidateButton) {
    for (var i = 0; i < IDOption.length; i++) {
        for (var j = 0; j < IDOption[i].AllID.length; j++) {
            if (IDOption[i].AllID[j] == IDOption[i].CorrectID) {
                document.getElementById(IDOption[i].AllID[j]).checked = true;
                document.getElementById(IDOption[i].AllID[j]).disabled = true;
                $('#' + IDOption[i].AllID[j]).next().attr('src', 'img/green.png');
            }
            else {
                document.getElementById(IDOption[i].AllID[j]).checked = false;
                document.getElementById(IDOption[i].AllID[j]).disabled = true;
            }
        }
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function ValidateCircleAnOption(IDOption, ValidateButton) {
    for (var i = 0; i < IDOption.length; i++) {
        for (var j = 0; j < IDOption[i].AllID.length; j++) {
            document.getElementById(IDOption[i].AllID[j]).disabled = true;
            if (document.getElementById(IDOption[i].AllID[j]).checked == true) {
                if (IDOption[i].AllID[j] == IDOption[i].CorrectID) {
                    $('#' + IDOption[i].AllID[j]).next().attr('src', 'img/green.png');
                }
                else {
                    $('#' + IDOption[i].AllID[j]).next().attr('src', 'img/red.png');
                }
            }
        }
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function RefreshCircleAnOption(IDOption, circlepath, ValidateButton) {
    for (var i = 0; i < IDOption.length; i++) {
        for (var j = 0; j < IDOption[i].AllID.length; j++) {
            document.getElementById(IDOption[i].AllID[j]).checked = false;
            document.getElementById(IDOption[i].AllID[j]).disabled = false;
            $('#' + IDOption[i].AllID[j]).next().attr('src', circlepath);
        }
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
    //document.getElementById(ValidateButton).disabled = false;
    //$('#'+ValidateButton).css('cursor','pointer');
    //$('#'+ValidateButton).css('pointer-events','initial');
}
//circle only one option type question's functions end



//Drag drop type question's functions start
function ShowAnswerDragDropFunc(locatedboxlist, dropableboxlist, ValidateButton) {
    for (i = 0; i < locatedboxlist.length; i++) {
        $('#' + locatedboxlist[i] + ' span').css('visibility', 'visible');
        if (!($('#' + locatedboxlist[i] + ' span').hasClass('rightans'))) {
            $('#' + locatedboxlist[i] + ' span').addClass('rightans');
        }
    }

    for (j = 0; j < dropableboxlist.length; j++) {
        $('#' + dropableboxlist[j]).css('visibility', 'hidden');
    }

    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function ValidateDragDropFunc(locatedboxlist, RefresDropList, ValidateButton) {

    for (i = 0; i < locatedboxlist.length; i++) {
        if (!(($('#' + RefresDropList[i].ID).position().left == RefresDropList[i].left) && ($('#' + RefresDropList[i].ID).position().top == RefresDropList[i].top))) {
            $('#' + locatedboxlist[i] + ' span').css('visibility', 'visible');
            if (!($('#' + locatedboxlist[i] + ' span').hasClass('rightans'))) {
                $('#' + locatedboxlist[i] + ' span').addClass('rightans');
            }
            $('#' + dropableboxlist[i]).css('visibility', 'hidden');
        }
    }

    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function RefreshDragDropFunc(locatedboxlist, RefresDropList, ValidateButton, Colorcode) {
    for (i = 0; i < locatedboxlist.length; i++) {
        $('#' + locatedboxlist[i] + ' span').css('visibility', 'hidden');
        if (!($('#' + locatedboxlist[i] + ' span').hasClass('rightans'))) {
            $('#' + locatedboxlist[i] + ' span').removeClass('rightans');
        }
    }

    for (j = 0; j < RefresDropList.length; j++) {
        $('#' + RefresDropList[j].ID).css('visibility', 'visible');
        $('#' + RefresDropList[j].ID).css('left', RefresDropList[j].left + 'px');
        $('#' + RefresDropList[j].ID).css('top', RefresDropList[j].top + 'px');
        $('#' + RefresDropList[j].ID).css('color', Colorcode);
    }

    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
    //document.getElementById(ValidateButton).disabled = false;
    //$('#' + ValidateButton).css('cursor', 'pointer');
    //$('#' + ValidateButton).css('pointer-events', 'initial');
}
//Drag drop type question's functions end

function RefreshDragDropAnywhereFunc(locatedboxlist, RefresDropList, ValidateButton, Colorcode) {
    for (i = 0; i < locatedboxlist.length; i++) {
        $('#' + locatedboxlist[i] + ' span').css('visibility', 'hidden');
        document.getElementById(locatedboxlist[i]).disabled = false;

        if (!($('#' + locatedboxlist[i] + ' span').hasClass('rightans'))) {
            $('#' + locatedboxlist[i] + ' span').removeClass('rightans');
            //ui-droppable-disabled
        }
        if (!($('#' + locatedboxlist[i] + ' span').hasClass('showans'))) {
            $('#' + locatedboxlist[i] + ' span').removeClass('showans');
        }
        if (!($('#' + locatedboxlist[i] + ' span').hasClass('wrongans'))) {
            $('#' + locatedboxlist[i] + ' span').removeClass('wrongans');
        }
        if (!($('#' + locatedboxlist[i]).hasClass('ui-droppable-disabled'))) {
            $('#' + locatedboxlist[i]).removeClass('ui-droppable-disabled');
        }
        var gr = $('#' + locatedboxlist[i]).droppable("option", "greedy");
        if (gr === true) {
            //$(this).droppable( "disable" );
            $('#' + locatedboxlist[i]).droppable("option", "greedy", true);
        }

        if ($('#' + locatedboxlist[i]).droppable("option", "disabled") === true) {
            //$(this).droppable( "disable" );
            $('#' + locatedboxlist[i]).droppable("option", "disabled", false);
        }
    }

    for (j = 0; j < RefresDropList.length; j++) {
        $('#' + RefresDropList[j].ID).css('visibility', 'visible');
        $('#' + RefresDropList[j].ID).css('left', RefresDropList[j].left + 'px');
        $('#' + RefresDropList[j].ID).css('top', RefresDropList[j].top + 'px');
        $('#' + RefresDropList[j].ID).css('color', Colorcode);
        $('#' + RefresDropList[j].ID).css('pointer-events', 'initial');

        if (($('#' + RefresDropList[j].ID).hasClass('rightans'))) {
            $('#' + RefresDropList[j].ID).removeClass('rightans');
            //ui-droppable-disabled
        }
        if (($('#' + RefresDropList[j].ID).hasClass('showans'))) {
            $('#' + RefresDropList[j].ID).removeClass('showans');
        }
        if (($('#' + RefresDropList[j].ID).hasClass('wrongans'))) {
            $('#' + RefresDropList[j].ID).removeClass('wrongans');
        }
    }

    sessionStorage.setItem('listitem', '');
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'pointer');
    $('#' + ValidateButton).css('pointer-events', 'initial');
    list1 = [];
    //sessionStorage.clear('')
}
//Drag drop type question's functions end

//circle multiple options type question's functions start
function ShowAnswerCheckBoxCircleSelection(ListAll, ListAns, ValidateButton) {
    for (var i = 0; i < ListAll.length; i++) {
        document.getElementById(ListAll[i]).disabled = true;
        if (ListAns.includes(ListAll[i])) {
            document.getElementById(ListAll[i]).checked = true;
            $('#' + ListAll[i]).next().attr('src', 'img/green.png');
        }
        else {
            document.getElementById(ListAll[i]).checked = false;
        }
    }

    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function ValidateCheckBoxCircleSelection(ListAll, ListAns, ValidateButton) {
    for (var i = 0; i < ListAll.length; i++) {
        document.getElementById(ListAll[i]).disabled = true;
        if (document.getElementById(ListAll[i]).checked == true) {
            if (ListAns.includes(ListAll[i])) {
                $('#' + ListAll[i]).next().attr('src', 'img/green.png');
            }
            else {
                $('#' + ListAll[i]).next().attr('src', 'img/red.png');
            }
        }
    }

    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function RefreshCheckBoxCircleSelection(ListAll, ValidateButton, circlepath) {

    for (var i = 0; i < ListAll.length; i++) {
        document.getElementById(ListAll[i]).disabled = false;
        document.getElementById(ListAll[i]).checked = false;
        $('#' + ListAll[i]).next().attr('src', circlepath);
    }

    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
    //document.getElementById(ValidateButton).disabled = false;
    //$('#' + ValidateButton).css('cursor', 'pointer');
    //$('#' + ValidateButton).css('pointer-events', 'initial');


}
//circle multiple options type question's functions end



//Match the following type question's functions start
function ShowAnswerMatchTheFollowing(ImageID, ValidateButton) {
    $('#' + ImageID).css('display', 'block');
    var lines = document.getElementsByClassName("line");
    for (var i = 0; i < lines.length; i++) {
        lines[i].style.display = "none";
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function ValidateMatchTheFollowing(tempJsonObj, ValidateButton) {
    var lines = document.getElementsByClassName('line');
    for (var i = 0; i < lines.length; i++) {
        var clist = lines[i].classList[0];
        if (tempJsonObj.includes(clist)) {
            $(lines[i]).css('border-color', 'green');
        }
        else {
            $(lines[i]).css('border-color', 'red');
        }
    }

    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function RefreshMatchTheFollowing(ImageID, ValidateButton) {

    var lines = document.getElementsByClassName("line");
    var lengthl = lines.length;
    var IDs = [];
    for (var i = 0; i < lengthl; i++) {
        IDs.push(lines[i].classList[0]);
    }

    for (var i = 0; i < lengthl; i++) {
        //  var element = document.getElementById(li);
        //element.parentNode.removeChild(element);
        $("." + IDs[i]).remove();
        //  document.getElementsByClassName(IDs[i]).parentNode.removeChild(document.getElementsByClassName(IDs[i]));
    }
    $('#' + ImageID).css('display', 'none');
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
    //document.getElementById(ValidateButton).disabled = false;
    //$('#' + ValidateButton).css('cursor', 'pointer');
    //$('#' + ValidateButton).css('pointer-events', 'initial');
}
//Match the following type question's functions end



//Highlight only one predefined part type question's functions start
function ShowAnswerHighlightOnePartFunc(ListIds, ValidateButtonID) {
    for (var i = 0; i < ListIds.length; i++) {
        if ($('#' + ListIds[i]).hasClass('under_span')) {
            $('#' + ListIds[i]).removeClass('under_span');
        }
        if ($('#' + ListIds[i]).hasClass('validate_span')) {
            $('#' + ListIds[i]).removeClass('validate_span');
        }

        $('#' + ListIds[i]).addClass('answer_span');
    }
    document.getElementById(ValidateButtonID).disabled = true;
}

function ValidateHighlightOnePartFunc(ListIds, ValidateButtonID) {
    for (var i = 0; i < ListIds.length; i++) {
        if ($('#' + ListIds[i]).hasClass('under_span')) {
            $('#' + ListIds[i]).removeClass('under_span');
            $('#' + ListIds[i]).addClass('validate_span');
        }
        else {
            $('#' + ListIds[i]).addClass('vapply_span');
        }

        if ($('#' + ListIds[i]).hasClass('answer_span')) {
            $('#' + ListIds[i]).removeClass('answer_span');
        }
    }
    document.getElementById(ValidateButtonID).disabled = true;
}

function RefreshHighlightOnePartfunc(ListIds, ValidateButtonID) {

    for (var i = 0; i < ListIds.length; i++) {
        if ($('#' + ListIds[i]).hasClass('under_span')) {
            $('#' + ListIds[i]).removeClass('under_span');
        }
        if ($('#' + ListIds[i]).hasClass('validate_span')) {
            $('#' + ListIds[i]).removeClass('validate_span');
        }
        if ($('#' + ListIds[i]).hasClass('answer_span')) {
            $('#' + ListIds[i]).removeClass('answer_span');
        }
        if ($('#' + ListIds[i]).hasClass('vapply_span')) {
            $('#' + ListIds[i]).removeClass('vapply_span');
        }

    }
    document.getElementById(ValidateButtonID).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
    //document.getElementById(ValidateButtonID).disabled = false;
}
//Highlight only one predefined part type question's functions end


//Sentence rewriting type question's functions start
//Note: use same input filed functions for show answers and refresh functions
function ValidateSentenceRewriteFunc(listjson, ValidateButton) {
    for (var i = 0; i < listjson.length; i++) {
        var string = $('#' + listjson[i].ID).val();
        string = string.replace(/\s\s+/g, ' ');
        string = string.trim();
        for (var j = 0; j < listjson[i].Value.length; j++) {
            if (string.toLowerCase() == listjson[i].Value[j].toLowerCase()) {
                $('#' + listjson[i].ID).addClass('rightans');
                break;
            }
            else {
                $('#' + listjson[i].ID).addClass('wrongans');
            }
        }
        document.getElementById(listjson[i].ID).disabled = true;
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}
//Sentence rewriting type question's functions end


//Sentence rewriting type question's functions start case sensitive
//Note: use same input filed functions for show answers and refresh functions
function ValidateSentenceRewriteCaseSensitiveFunc(listjson, ValidateButton) {
    for (var i = 0; i < listjson.length; i++) {
        var string = $('#' + listjson[i].ID).val();
        string = string.replace(/\s\s+/g, ' ');
        string = string.trim();
        for (var j = 0; j < listjson[i].Value.length; j++) {
            if (string == listjson[i].Value[j]) {
                $('#' + listjson[i].ID).addClass('rightans');
                break;
            }
            else {
                $('#' + listjson[i].ID).addClass('wrongans');
            }
        }
        document.getElementById(listjson[i].ID).disabled = true;
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}
//Sentence rewriting type question's functions end case sensitive


//tick only one option type question's functions start
function ShowAnswerTickOption(IDOption, ValidateButton) {
    for (var i = 0; i < IDOption.length; i++) {
        for (var j = 0; j < IDOption[i].AllID.length; j++) {
            if (IDOption[i].AllID[j] == IDOption[i].CorrectID) {
                document.getElementById(IDOption[i].AllID[j]).checked = true;
                document.getElementById(IDOption[i].AllID[j]).disabled = true;
                //$('#' + IDOption[i].AllID[j]).next().attr('src', 'img/green.png');
                if ($('#' + IDOption[i].AllID[j]).next().hasClass('tic_red')) {
                    $('#' + IDOption[i].AllID[j]).next().removeClass('tic_red');
                }
                if ($('#' + IDOption[i].AllID[j]).next().hasClass('tic_green')) {
                    $('#' + IDOption[i].AllID[j]).next().removeClass('tic_green');
                }
                $('#' + IDOption[i].AllID[j]).next().addClass('tic_green');
            }
            else {
                document.getElementById(IDOption[i].AllID[j]).checked = false;
                document.getElementById(IDOption[i].AllID[j]).disabled = true;
            }
        }
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function ValidateTickAnOption(IDOption, ValidateButton) {
    for (var i = 0; i < IDOption.length; i++) {
        for (var j = 0; j < IDOption[i].AllID.length; j++) {
            document.getElementById(IDOption[i].AllID[j]).disabled = true;
            if (document.getElementById(IDOption[i].AllID[j]).checked == true) {
                if (IDOption[i].AllID[j] == IDOption[i].CorrectID) {
                    //$('#' + IDOption[i].AllID[j]).next().attr('src', 'img/green.png');
                    $('#' + IDOption[i].AllID[j]).next().addClass('tic_green');
                }
                else {
                    //$('#' + IDOption[i].AllID[j]).next().attr('src', 'img/red.png');
                    if ($('#' + IDOption[i].AllID[j]).next().hasClass('tic_blue')) {
                        $('#' + IDOption[i].AllID[j]).next().removeClass('tic_blue');
                    }

                    $('#' + IDOption[i].AllID[j]).next().addClass('tic_red');

                }
            }
        }
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function RefreshTickAnOption(IDOption, ValidateButton) {
    for (var i = 0; i < IDOption.length; i++) {
        for (var j = 0; j < IDOption[i].AllID.length; j++) {
            document.getElementById(IDOption[i].AllID[j]).checked = false;
            document.getElementById(IDOption[i].AllID[j]).disabled = false;
            if ($('#' + IDOption[i].AllID[j]).next().hasClass('tic_blue')) {
                $('#' + IDOption[i].AllID[j]).next().removeClass('tic_blue');
            }
            if ($('#' + IDOption[i].AllID[j]).next().hasClass('tic_red')) {
                $('#' + IDOption[i].AllID[j]).next().removeClass('tic_red');
            }
            if ($('#' + IDOption[i].AllID[j]).next().hasClass('tic_green')) {
                $('#' + IDOption[i].AllID[j]).next().removeClass('tic_green');
            }

        }
    }

    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
    //document.getElementById(ValidateButton).disabled = false;
    //$('#' + ValidateButton).css('cursor', 'pointer');
    //$('#' + ValidateButton).css('pointer-events', 'initial');
}
//tick only one option type question's functions end

function validationButton(ValidateButton) {
    if (document.getElementById(ValidateButton).disabled == true) {
        document.getElementById(ValidateButton).disabled = false;
        $('#' + ValidateButton).css('cursor', 'pointer');
        $('#' + ValidateButton).css('pointer-events', 'initial');
    }
}

//circle only one option type question's functions start multi answers
function ShowAnswerCircleAnOptionMultiAns(IDOption, ValidateButton) {
    for (var i = 0; i < IDOption.length; i++) {
        for (var j = 0; j < IDOption[i].AllID.length; j++) {

            if ((IDOption[i].CorrectIDs).includes(IDOption[i].AllID[j])) {
                document.getElementById(IDOption[i].AllID[j]).checked = true;
                document.getElementById(IDOption[i].AllID[j]).disabled = true;
                $('#' + IDOption[i].AllID[j]).next().attr('src', '../img/green.png');
            }
            else {
                document.getElementById(IDOption[i].AllID[j]).checked = false;
                document.getElementById(IDOption[i].AllID[j]).disabled = true;
            }
        }
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function ValidateCircleAnOptionMultiAns(IDOption, ValidateButton) {
    for (var i = 0; i < IDOption.length; i++) {
        for (var j = 0; j < IDOption[i].AllID.length; j++) {
            document.getElementById(IDOption[i].AllID[j]).disabled = true;
            if (document.getElementById(IDOption[i].AllID[j]).checked == true) {

                if ((IDOption[i].CorrectIDs).includes(IDOption[i].AllID[j])) {
                    $('#' + IDOption[i].AllID[j]).next().attr('src', '../img/green.png');
                }
                else {
                    $('#' + IDOption[i].AllID[j]).next().attr('src', '../img/red.png');
                }
            }
        }
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function RefreshCircleAnOptionMultiAns(IDOption, circlepath, ValidateButton) {
    for (var i = 0; i < IDOption.length; i++) {
        for (var j = 0; j < IDOption[i].AllID.length; j++) {
            document.getElementById(IDOption[i].AllID[j]).checked = false;
            document.getElementById(IDOption[i].AllID[j]).disabled = false;
            $('#' + IDOption[i].AllID[j]).next().attr('src', circlepath);
        }
    }

    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
    //document.getElementById(ValidateButton).disabled = false;
    //$('#' + ValidateButton).css('cursor', 'pointer');
    //$('#' + ValidateButton).css('pointer-events', 'initial');
}
//circle only one option type question's functions end multi answers

//underline only one option type question's functions start multi answers in one 
function ShowAnswerUnderLineAnOptionMultiAns(IDOption, ValidateButton) {
    for (var i = 0; i < IDOption.length; i++) {
        for (var j = 0; j < IDOption[i].AllID.length; j++) {

            if ((IDOption[i].CorrectIDs).includes(IDOption[i].AllID[j])) {
                document.getElementById(IDOption[i].AllID[j]).checked = true;
                document.getElementById(IDOption[i].AllID[j]).disabled = true;
                $('#' + IDOption[i].AllID[j]).next().attr('src', '../img/green-line.png');
            }
            else {
                document.getElementById(IDOption[i].AllID[j]).checked = false;
                document.getElementById(IDOption[i].AllID[j]).disabled = true;
            }
        }
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function ValidateUnderLineAnOptionMultiAns(IDOption, ValidateButton) {
    for (var i = 0; i < IDOption.length; i++) {
        var checkedcount = 0, correctcount = 0;
        for (var j = 0; j < IDOption[i].AllID.length; j++) {
            document.getElementById(IDOption[i].AllID[j]).disabled = true;
            if (document.getElementById(IDOption[i].AllID[j]).checked == true) {
                if ((IDOption[i].CorrectIDs).includes(IDOption[i].AllID[j])) {
                    correctcount = correctcount + 1;
                }
                checkedcount = checkedcount + 1;
            }
        }

        if (correctcount == IDOption[i].CorrectIDs.length && checkedcount == IDOption[i].CorrectIDs.length) {
            for (var k = 0; k < IDOption[i].AllID.length; k++) {
                if (document.getElementById(IDOption[i].AllID[k]).checked == true) {
                    $('#' + IDOption[i].AllID[k]).next().attr('src', '../img/green-line.png');
                }
            }
        }
        else {
            for (var k = 0; k < IDOption[i].AllID.length; k++) {
                if (document.getElementById(IDOption[i].AllID[k]).checked == true) {
                    $('#' + IDOption[i].AllID[k]).next().attr('src', '../img/red-line.png');
                }
            }
        }
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function ValidateUnderLineAnOptionMultiAnsSeperateValidate(IDOption, ValidateButton) {
    for (var i = 0; i < IDOption.length; i++) {
        for (var j = 0; j < IDOption[i].AllID.length; j++) {
            document.getElementById(IDOption[i].AllID[j]).disabled = true;
            if (document.getElementById(IDOption[i].AllID[j]).checked == true) {

                if ((IDOption[i].CorrectIDs).includes(IDOption[i].AllID[j])) {
                    $('#' + IDOption[i].AllID[j]).next().attr('src', '../img/green-line.png');
                }
                else {
                    $('#' + IDOption[i].AllID[j]).next().attr('src', '../img/red-line.png');
                }
            }
        }
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}


function RefreshUnderLineAnOptionMultiAns(IDOption, circlepath, ValidateButton) {
    for (var i = 0; i < IDOption.length; i++) {
        for (var j = 0; j < IDOption[i].AllID.length; j++) {
            document.getElementById(IDOption[i].AllID[j]).checked = false;
            document.getElementById(IDOption[i].AllID[j]).disabled = false;
            $('#' + IDOption[i].AllID[j]).next().attr('src', circlepath);
        }
    }

    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
    //document.getElementById(ValidateButton).disabled = false;
    //$('#' + ValidateButton).css('cursor', 'pointer');
    //$('#' + ValidateButton).css('pointer-events', 'initial');
}
//underline only one option type question's functions end multi answers in one


//circle multiple options  type question's With Div functions start
function ShowAnswerCircleAnOptionMultiAnsWithDiv(IDOption, ValidateButton) {
    for (var i = 0; i < IDOption.length; i++) {
        for (var j = 0; j < IDOption[i].AllID.length; j++) {

            if ((IDOption[i].CorrectIDs).includes(IDOption[i].AllID[j])) {
                document.getElementById(IDOption[i].AllID[j]).checked = true;
                document.getElementById(IDOption[i].AllID[j]).disabled = true;
                $('#' + IDOption[i].AllID[j]).next().css('border-color', '#009c4c', '!important');
                $('#' + IDOption[i].AllID[j]).next().css('visibility', 'visible', '!important');
            }
            else {
                document.getElementById(IDOption[i].AllID[j]).checked = false;
                document.getElementById(IDOption[i].AllID[j]).disabled = true;
            }
        }
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function ValidateCircleAnOptionMultiAnsWithDiv(IDOption, ValidateButton) {
    for (var i = 0; i < IDOption.length; i++) {
        for (var j = 0; j < IDOption[i].AllID.length; j++) {
            document.getElementById(IDOption[i].AllID[j]).disabled = true;
            if (document.getElementById(IDOption[i].AllID[j]).checked == true) {

                if ((IDOption[i].CorrectIDs).includes(IDOption[i].AllID[j])) {
                    $('#' + IDOption[i].AllID[j]).next().css('border-color', '#009c4c', '!important');
                    $('#' + IDOption[i].AllID[j]).next().css('visibility', 'visible', '!important');
                }
                else {
                    $('#' + IDOption[i].AllID[j]).next().css('border-color', 'red', '!important');
                    $('#' + IDOption[i].AllID[j]).next().css('visibility', 'visible', '!important');
                }
            }
        }
    }
    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
}

function RefreshCircleAnOptionMultiAnsWithDiv(IDOption, bordercolor, ValidateButton) {
    for (var i = 0; i < IDOption.length; i++) {
        for (var j = 0; j < IDOption[i].AllID.length; j++) {
            document.getElementById(IDOption[i].AllID[j]).checked = false;
            document.getElementById(IDOption[i].AllID[j]).disabled = false;
            $('#' + IDOption[i].AllID[j]).next().css('border-color',bordercolor, '!important');
            $('#' + IDOption[i].AllID[j]).next().css('visibility', 'hidden', '!important');
        }
    }

    document.getElementById(ValidateButton).disabled = true;
    $('#' + ValidateButton).css('cursor', 'not-allowed');
    $('#' + ValidateButton).css('pointer-events', 'none');
    //document.getElementById(ValidateButton).disabled = false;
    //$('#' + ValidateButton).css('cursor', 'pointer');
    //$('#' + ValidateButton).css('pointer-events', 'initial');
}
//circle multiple options type question's With Div functions end

