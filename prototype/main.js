//@esmodpp
//@namespace GLOBAL

//@require Data.Functional.Array

//@require Util.Arrayize
var $A = Util.Arrayize.arrayize;

//@require WebBrowser.GUI.DragAndDrop
var setDnD = WebBrowser.GUI.setDragAndDrop;



function getText ( node ) {
    switch ( node.nodeType ) {
        case 1:  // ELEMENT_NODE
            return $A(node.childNodes).map(function(it){
                return getText(it);
            }).join("");
        case 3:  // TEXT_NODE
        case 4:  // CDATA_SECTION_NODE
            return node.nodeValue;
        default:
            return "";
    }
}



var article = {};

function Article ( xml ) {
    this.id       = xml.getAttributeNode("id").value;
    this.opinion  = xml.getAttributeNode("opinion").value;
    this.question = xml.getAttributeNode("question").value;
    this.confirm  = xml.getAttributeNode("confirm").value;
    this.progress = xml.getAttributeNode("progress").value;
    this.memo     = xml.getAttributeNode("memo").value;
    this.name     = getText( xml.getElementsByTagName("name")[0] );
    this.mail     = getText( xml.getElementsByTagName("mail")[0] );
    this.subject  = getText( xml.getElementsByTagName("subject")[0] );
    this.date     = getText( xml.getElementsByTagName("date")[0] );
    this.body     = getText( xml.getElementsByTagName("body")[0] );
    this.children = $A( xml.getElementsByTagName("child") ).map(function(it){ return getText(it); });
    this.reference = $A( xml.getElementsByTagName("referent") ).map(function(it){ return getText(it); });
    article[this.id] = this;
}



//@export main
function main ( el ) {
    el = $(el);
    if ( !el ) throw new Error("can't find corresponding element");
    var timer = loadingAnime(el);
    new Ajax.Request(
        "../article/",
        {
            onFailure : function ( req ) {
                            clearInterval(timer);
                            el.innerHTML = "Failed.";
                        },
            onSuccess : function ( req ) {
                            clearInterval(timer);
                            var a = $A(req.responseXML.getElementsByTagName("article")).map(function(it){return new Article(it)});
                            structChildren(el, a);
                            backgroundLoad(a, function(){});
                        }
        }
    );
}


function loadingAnime ( el ) {
    var i = 0;
    return setInterval(function(){
        el.innerHTML = "Now loading... " + ["\uFF5C", "\uFF0F", "\u2015", "\uFF3C"][i=(i+1)%4];
    }, 125);
}


function structChildren ( el, a ) {
    while ( el.hasChildNodes() ) el.removeChild(el.lastChild);
    if ( a.length ) {
        a.sort(function(x,y){
            return x.date < y.date  ?  -1  :
                   x.date > y.date  ?   1  :  0;
        });
        a.forEach(function(it){
            el.appendChild( structArticle(it) );
        });
    } else {
        el.innerHTML = "<span style='color:gray;'>No child.</span>";
    }
}


function structArticle ( art ) {
    if ( !(art instanceof Article) ) art = article[Math.floor(art)];
    if ( !art ) throw new Error("Invalid article");

    var children = document.createElement("div");
    children.className = "children";
    children.style.display = "none";

    var fold = document.createElement("span");
    fold.innerHTML = "(+)";
    fold.style.cursor = "pointer";
    var open=false, loaded=false;
    fold.onclick = function ( ) {
        if ( open ) {
            open = false;
            children.style.display = "none";
            fold.innerHTML = "(+)";
        }
        else {
            open = true;
            fold.innerHTML = "(-)";
            children.style.display = "";
            if ( !loaded ) {
                loaded = true;
                fill(children, art.children);
            }
        }
    };
    
    var subject = document.createElement("span");
    subject.className = "subject";
    subject.style.cursor = "pointer";
    subject.onclick = function ( ) {
        return displayArticle(art);
    };
    subject.appendChild(document.createTextNode(art.subject));
    
    var name = document.createElement("a");
    name.className = "name";
    if ( art.mail ) name.href = "mailto:" + art.mail;
    name.appendChild(document.createTextNode(art.name));
    
    var article = document.createElement("div");
    article.appendChild( fold );
    article.appendChild( document.createTextNode(" [" + art.id + "]") );
    article.appendChild( subject );
    article.appendChild( document.createTextNode(" -- ") );
    article.appendChild( name );
    article.appendChild( document.createTextNode(" (" + art.date + ")") );
    
    var div = document.createElement("div");
    div.appendChild( article );
    div.appendChild( children );
    return div;
}


function backgroundLoad ( arts, cont ) {
    var i = -1;
    return function self ( ) {
        if ( ++i >= arts.length ) {
            return cont();
        } else {
            return backgroundLoadChildren(arts[i].children, self);
        }
    }();
}

function backgroundLoadChildren ( ids, cont ) {
    if ( !ids.length ) {
        return cont();
    } else {
        new Ajax.Request(
            "../article/",
            {
                postBody: "id=" + ids,
                onSuccess : function ( req ) {
                        var a = $A( req.responseXML.getElementsByTagName("article") ).map(function(it){
                                      return new Article(it);
                                });
                        backgroundLoad(a, cont);
                    }
            }
        );
    }
}



//@export fill
function fill ( el, id ) {
    el = $(el);
    if ( id.every(function(it){ return article[it]; }) ) {
        structChildren(el, id.map(function(it){
            return article[it];
        }));
    } else {
        var timer = loadingAnime(el);
        new Ajax.Request(
            "../article/",
            {
                postBody: id  ?  "id=" + id  :  undefined,
                onFailure : function ( req ) {
                                clearInterval(timer);
                                el.innerHTML = "Failed.";
                            },
                onSuccess : function ( req ) {
                                clearInterval(timer);
                                var a = $A(req.responseXML.getElementsByTagName("article")).map(function(it){return new Article(it)});
                                structChildren(el, a);
                            }
            }
        );
    }
}




var articleWindow = {};

function moveUp ( win ) {
    for ( var i in articleWindow ) {
        if ( articleWindow[i] && articleWindow[i].style ) {
            articleWindow[i].style.zIndex = 1;
        }
    }
    win.style.zIndex = 2;
}

function displayArticle ( art ) {
    if ( !(art instanceof Article) ) art = article[Math.floor(art)];
    if ( !art ) throw new Error("Invalid article");
    if ( articleWindow[art.id] ) {
        moveUp(articleWindow[art.id]);
        return articleWindow[art.id];
    }
    
    var win = document.createElement("table");
    win.className = "article_window"
    win.border = win.cellPadding = win.cellSpacing = 0;
    win.style.position = "absolute";
    win.style.left     = "100px";
    win.style.top      = "100px";
    win.onmousedown = function ( ) {
        moveUp(win);
    };
    
    var tbody = win.appendChild( document.createElement("tbody") );

    var title = tbody.appendChild( document.createElement("tr") );
    title.className = "window_title";
    title.style.cursor = "move";
    tbody.appendChild(title);

    title.appendChild( document.createElement("td") )
         .appendChild( document.createTextNode("[" + art.id + "] " + art.subject) );
    
    var close = title.appendChild( document.createElement("td") );
    close.style.textAlign = "right";
    var close_button = document.createElement("input");
    close_button.type  = "button";
    close_button.value = "X";
    close_button.onclick = function ( ) {
        win.parentNode.removeChild(win);
        delete articleWindow[art.id];
    };
    close.appendChild(close_button);
    
    var info = document.createElement("td");
    info.colSpan = 2;
    tbody.appendChild( document.createElement("tr") )
         .appendChild( info );
    info.appendChild( document.createTextNode(art.name + " -- " + art.date) );
    info.appendChild( document.createElement("hr") );
    
    var body_td = tbody.appendChild( document.createElement("tr") )
                       .appendChild( document.createElement("td") );
    body_td.colSpan = 2;
    
    var body = document.createElement("pre");
    body.style.width    = "400px";
    body.style.height   = "200px";
    body.style.overflow = "auto";
    body.style.margin   = 0;
    body.appendChild( document.createTextNode(art.body) );
    body_td.appendChild(body);
    
    var resize = tbody.appendChild( document.createElement("tr") );
    resize.appendChild( document.createElement("td") );
    resize = resize.appendChild( document.createElement("td") );
    resize.appendChild( document.createTextNode("\u253C") );
    resize.style.width           = "30px";
    resize.style.fontSize        = "30px";
    resize.style.fontFamily      = "monospace";
    resize.style.backgroundColor = "#EEEEEE";
    resize.style.borderWidth     = 0;
    resize.style.padding         = 0;
    resize.style.margin          = 0;
    resize.style.cursor          = "nw-resize";
    
    var posX, posY;
    setDnD(title, {
        start: function ( e ) {
            posX = e.clientX;
            posY = e.clientY;
        },
        move: function ( e ) {
            win.style.left = parseInt(win.style.left) + e.clientX - posX + "px";
            win.style.top  = parseInt(win.style.top ) + e.clientY - posY + "px";
            posX = e.clientX;
            posY = e.clientY;
        }
    });

    var startX, startY, origW, origH;
    setDnD(resize, {
        start: function ( e ) {
            startX = e.clientX;
            startY = e.clientY;
            origW  = parseInt(body.style.width)  || 0;
            origH  = parseInt(body.style.height) || 0;
        },
        move: function ( e ) {
            var w = origW + e.clientX - startX;
            w = w <= 0 ? 1 : w;
            var h = origH + e.clientY - startY;
            h = h <= 0 ? 1 : h;
            body.style.width  = w + "px";
            body.style.height = h + "px";
        }
    });
    
    document.body.appendChild(win);
    moveUp(win);
    articleWindow[art.id] = win;
    return win;
}

