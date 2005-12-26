(function(){
    if ( !this.data || (typeof this.data != 'object' && typeof this.data != 'function') ) this.data = new Object();
    if ( !this.data.error || (typeof this.data.error != 'object' && typeof this.data.error != 'function') ) this.data.error = new Object();
    if ( this.data.error.Error === undefined ) this.data.error.Error = undefined;
    if ( this.data.error.newErrorClass === undefined ) this.data.error.newErrorClass = undefined;
    if ( this.data.error.Exception === undefined ) this.data.error.Exception = undefined;
    if ( this.data.error.newExceptionClass === undefined ) this.data.error.newExceptionClass = undefined;
with ( function(){

        return function () {
            var VERSION ;
            var NAMESPACE;
            NAMESPACE = 'data.error';
// We declare `Error' in this namespace, while we need to access 
// ECMAScript's native `Error' object.
// That's why we don't use @namespace here.


data.error.Error = function ( message ) {
    if ( message !== undefined ) this.message = message;
    var e = Error.apply(this, arguments);
    for ( var i in e ) {
        if ( i=='name' || i=='message' ) continue;
        this[i] = e[i];
    }
};
var proto = data.error.Error.prototype = new Error();
proto.constructor = data.error.Error;
proto.name        = NAMESPACE + ".Error";
proto.message     = "something's wrong";
proto.toString = function ( ) {
    var s = String(this.message);
    return  s  ?  this.name + ": " + s
               :  this.name;
};

function newErrorClass ( name, init ) {
    var c = function ( ) {
        if ( typeof init == "function" ) var ret = init.apply(this, arguments);
        if ( ret !== false ) {
            if ( arguments[0] !== undefined ) this.message = arguments[0];
            var e = Error.apply(this, arguments);
            for ( var i in e ) {
                if ( this.hasOwnProperty(i) || i=='name' || i=='message' ) continue;
                this[i] = e[i];
            }
        }
    };
    var proto = c.prototype = new data.error.Error();
    proto.constructor = c;
    proto.name        = name;
    return c;
}


function Exception ( message ) {
    if ( message !== undefined ) this.message = message;
    var e = Error.apply(this, arguments);
    for ( var i in e ) {
        if ( i=='name' || i=='message' ) continue;
        this[i] = e[i];
    }
}
var proto = Exception.prototype = new Error();
proto.constructor = Exception;
proto.name        = NAMESPACE + ".Exception";
proto.message     = "an exception has occurred.";
proto.toString = function ( ) {
    var s = String(this.message);
    return  s  ?  this.name + ": " + s
               :  this.name;
};

function newExceptionClass ( name, init ) {
    var c = function ( ) {
        if ( typeof init == "function" ) var ret = init.apply(this, arguments);
        if ( ret !== false ) {
            if ( arguments[0] !== undefined ) this.message = arguments[0];
            var e = Error.apply(this, arguments);
            for ( var i in e ) {
                if ( this.hasOwnProperty(i) || i=='name' || i=='message' ) continue;
                this[i] = e[i];
            }
        }
    };
    var proto = c.prototype = new Exception();
    proto.constructor = c;
    proto.name        = name;
    return c;
}



            return {
                $newErrorClass: newErrorClass, $Exception: Exception, $newExceptionClass: newExceptionClass
            };
        }();
    }.call(null) ) {
    this.data.error.newErrorClass = $newErrorClass;
    this.data.error.Exception = $Exception;
    this.data.error.newExceptionClass = $newExceptionClass;
}
}).call(null);

(function(){
    if ( !this.data || (typeof this.data != 'object' && typeof this.data != 'function') ) this.data = new Object();
    if ( !this.data.error || (typeof this.data.error != 'object' && typeof this.data.error != 'function') ) this.data.error = new Object();
    if ( this.data.error.NotImplementedError === undefined ) this.data.error.NotImplementedError = undefined;
with ( function(){
with ( data.error ) {

        return function () {
            var VERSION = '0.1.1';
            var NAMESPACE;
            
NAMESPACE = 'data.error';


var NotImplementedError = newErrorClass(
    NAMESPACE + ".NotImplementedError",
    function ( message, method ) {
        this.method = method;
    }
);

var proto = NotImplementedError.prototype;

proto.message = "a required method has not been implemented.";

proto.toString = function ( ) {
    if ( this.hasOwnProperty("message") || !this.methd ) {
        return Error.prototype.toString.call(this);
    }
    else {
        var e = new NotImplementedError();
        for ( var i in this ) e[i] = this[i];
        e.message = "an optional method `" + this.method + "' is not supported";
        return e.toString();
    }
};


            return {
                $NotImplementedError: NotImplementedError
            };
        }();
    }
}.call(null) ) {
    this.data.error.NotImplementedError = $NotImplementedError;
}
}).call(null);

(function(){
    if ( !this.data || (typeof this.data != 'object' && typeof this.data != 'function') ) this.data = new Object();
    if ( !this.data.enumerable || (typeof this.data.enumerable != 'object' && typeof this.data.enumerable != 'function') ) this.data.enumerable = new Object();
    if ( !this.data || (typeof this.data != 'object' && typeof this.data != 'function') ) this.data = new Object();
    if ( !this.data.error || (typeof this.data.error != 'object' && typeof this.data.error != 'function') ) this.data.error = new Object();
    if ( this.data.enumerable.Enumerable === undefined ) this.data.enumerable.Enumerable = undefined;
    if ( this.data.enumerable.discontinue === undefined ) this.data.enumerable.discontinue = undefined;
    if ( this.data.enumerable.DiscontinueException === undefined ) this.data.enumerable.DiscontinueException = undefined;
    if ( this.data.enumerable.ignore === undefined ) this.data.enumerable.ignore = undefined;
    if ( this.data.enumerable.IgnoreException === undefined ) this.data.enumerable.IgnoreException = undefined;
    if ( this.data.enumerable.return_list === undefined ) this.data.enumerable.return_list = undefined;
    if ( this.data.enumerable.ReturnListException === undefined ) this.data.enumerable.ReturnListException = undefined;
with ( function(){
with ( data.enumerable ) {
with ( data.error ) {

        return function () {
            var VERSION = '0.1.0';
            var NAMESPACE;
            


NAMESPACE = 'data.enumerable';


function Enumerable ( ) {
    // This is a kind of abstract class.
}

var proto = Enumerable.prototype;

+function(){  // closure
    var obj_name = "[object " + NAMESPACE + ".Enumerable]";
    proto.toString = function ( ) {
        return obj_name;
    };
}();

proto.iterator = function ( ) {
    throw new NotImplementedError("`iterator' method is not implemented. Any " + Enumerable.prototype.toString() + " must implement a proper version of it.", "iterator");
};

proto.toArray = function ( ) {
    var a = [];
    for ( var it=this.iterator();  !it.isTail();  it=it.next() ) a.push(it.value());
    return a;
};

proto.forEach = function ( f ) {
    for ( var it=this.iterator();  !it.isTail();  it=it.next() ) {
        try {
            f( it.value() );
        }
        catch ( e ) {
            if ( e instanceof DiscontinueException ) {
                return;
            }
            else if ( e instanceof IgnoreException ) {
                // Do nothing.
            }
            else if ( e instanceof ReturnListException ) {
                // Do nothimg.
            }
            else {
                throw e;
            }
        }
    }
};



function discontinue ( /* variable arguments */ ) {
    throw new DiscontinueException(arguments);
}

function DiscontinueException ( args ) {
    this.args = args;
}
var proto = DiscontinueException.prototype;
proto.name    = NAMESPACE + ".DiscontinueException";
proto.message = "unusual use of `discontinue' (this should be caught by `forEach' or another iteration-methods).";


function ignore ( /* variable arguments */ ) {
    throw new IgnoreException(arguments);
}

function IgnoreException ( args ) {
    this.args = args;
}
var proto = IgnoreException.prototype;
proto.name    = NAMESPACE + ".IgnoreException";
proto.message = "unusual use of `ignore' (this should be caught by `forEach' or another iteration-methods).";


function return_list ( /* variable arguments */ ) {
    throw new ReturnListException(arguments);
}

function ReturnListException ( args ) {
    this.args = args;
}
var proto = ReturnListException.prototype;
proto.name    = NAMESPACE + ".ReturnListException";
proto.message = "unusual use of `return_list' (this should be caught by `forEach' or another iteration-methods).";




            return {
                $Enumerable: Enumerable, $discontinue: discontinue, $DiscontinueException: DiscontinueException, $ignore: ignore, $IgnoreException: IgnoreException, $return_list: return_list, $ReturnListException: ReturnListException
            };
        }();
    }
}
}.call(null) ) {
    this.data.enumerable.Enumerable = $Enumerable;
    this.data.enumerable.discontinue = $discontinue;
    this.data.enumerable.DiscontinueException = $DiscontinueException;
    this.data.enumerable.ignore = $ignore;
    this.data.enumerable.IgnoreException = $IgnoreException;
    this.data.enumerable.return_list = $return_list;
    this.data.enumerable.ReturnListException = $ReturnListException;
}
}).call(null);

(function(){
    if ( !this.data || (typeof this.data != 'object' && typeof this.data != 'function') ) this.data = new Object();
    if ( !this.data.enumerable || (typeof this.data.enumerable != 'object' && typeof this.data.enumerable != 'function') ) this.data.enumerable = new Object();
    if ( !this.data || (typeof this.data != 'object' && typeof this.data != 'function') ) this.data = new Object();
    if ( !this.data.error || (typeof this.data.error != 'object' && typeof this.data.error != 'function') ) this.data.error = new Object();
    if ( !this.data || (typeof this.data != 'object' && typeof this.data != 'function') ) this.data = new Object();
    if ( !this.data.functional || (typeof this.data.functional != 'object' && typeof this.data.functional != 'function') ) this.data.functional = new Object();
    if ( this.data.functional.Collection === undefined ) this.data.functional.Collection = undefined;
    if ( this.data.functional.List === undefined ) this.data.functional.List = undefined;
with ( function(){
with ( data.functional ) {
with ( data.error ) {
with ( data.enumerable ) {

        return function () {
            var VERSION = '0.2.0';
            var NAMESPACE;
            



NAMESPACE = 'data.functional';


function Collection ( ) {
    // This is kind of abstract class.
}

var proto = Collection.prototype = new Enumerable();
proto.constructor = Collection;

+function(){  //closure
    var obj_name = "[object " + NAMESPACE + ".Collection]";
    proto.toString = function ( ) {
        return obj_name;
    };
};

proto.add = function ( ) {
    throw new NotImplementedError(undefined, "add");
};

proto.isEmpty = function ( ) {
    return this.iterator().isTail();
};

proto.empty = function ( ) {
    throw new NotImplementedError(undefined, "empty");
};

proto.size = function ( ) {
    for ( var i=0, it=this.iterator();  !it.isTail();  i++, it=it.next() );
    return i;
};

proto.copy = function ( ) {
    var c = new this.constructor();
    for ( var it=this.iterator();  !it.isTail();  it=it.next() ) {
        c.add(it.value());
    }
    return c;
};

proto.equals = function ( another ) {
    if ( !(another instanceof Collection) ) return false;
    var it1 = this.iterator(), it2 = another.iterator();
    for ( ;  !it1.isTail() && !it2.isTail();  it1=it1.next(), it2=it2.next() ) {
        var l = it1.value();
        var r = it2.value();
        if ( typeof l.equals == "function" ) {
            if ( !l.equals(r) ) return false;
        }
        else {
            if ( l !== r ) return false;
        }
    }
    return it1.isTail() && it2.isTail();
};

proto.filter = function ( f ) {
    var c = new this.constructor();
    for ( var it=this.iterator();  !it.isTail();  it=it.next() ) {
        var v = it.value();
        if ( f(v) ) c.add(v);
    }
    return c;
};

proto.grep = function ( re ) {
    if ( !(re instanceof RegExp) ) re = new Regex(re);
    return this.filter(function(it){
        return String(it).match(re);
    });
};

proto.map = function ( f ) {
    var c = new this.constructor();
    for ( var it=this.iterator();  !it.isTail();  it=it.next() ) {
        try {
            c.add( f(it.value()) );
        }
        catch ( e ) {
            if ( e instanceof DiscontinueException ) {
                for ( var i=0;  i < e.args.length;  i++ ) c.add(e.args[i]);
                return c;
            }
            else if ( e instanceof IgnoreException ) {
                // Do nothing.
            }
            else if ( e instanceof ReturnListException ) {
                for ( var i=0;  i < e.args.length;  i++ ) c.add(e.args[i]);
            }
            else {
                throw e;
            }
        }
    }
    return c;
};

proto.foldl = function ( f, s ) {
    for ( var it=this.iterator();  !it.isTail();  it=it.next() ) {
        try {
            s = f(s, it.value());
        }
        catch ( e ) {
            if ( e instanceof DiscontinueException ) {
                return e.args[e.args.length-1];
            }
            else if ( e instanceof IgnoreException ) {
                // Do nothing.
            }
            else if ( e instanceof ReturnListException ) {
                s = e.args[e.args.length-1];
            }
            else {
                throw e;
            }
        }
    }
    return s;
};

proto.foldl1 = function ( f ) {
    var it = this.iterator();
    if ( it.isTail() ) return undefined;
    var s = it.value();
    it = it.next();
    for ( ;  !it.isTail();  it=it.next() ) {
        try {
            s = f(s, it.value());
        }
        catch ( e ) {
            if ( e instanceof DiscontinueException ) {
                return e.args[e.args.length-1];
            }
            else if ( e instanceof IgnoreException ) {
                // Do nothing.
            }
            else if ( e instanceof ReturnListException ) {
                s = e.args[e.args.length-1];
            }
            else {
                throw e;
            }
        }
    }
    return s;
};


proto.every = function ( f ) {
    return this.foldl(function ( it ) {
        return f(it) || discontinue(false);
    }, true);
};

proto.some = function ( f ) {
    return this.foldl(function ( it ) {
        return f(it) && discontinue(true);
    }, false);
};



function List ( ) {
    // This is a kind of abstract class.
}

var proto = List.prototype = new Collection();
proto.constructor = List;

proto.pop = function ( ) {
    throw new NotImplementedError(undefined, "pop");
};

proto.push = function ( ) {
    throw new NotImplementedError(undefined, "push");
};

proto.shift = function ( ) {
    throw new NotImplementedError(undefined, "shift");
};

proto.unshift = function ( ) {
    throw new NotImplementedError(undefined, "unshift");
};

proto.equals = function ( another ) {
    if ( !(another instanceof List) ) return false;
    return Collection.prototype.equals.call(this, another);
};

proto.head = function ( ) {
    return this.iterator().value();
};

proto.tail = function ( ) {
    return this.reverse_iterator().value();
};

proto.join = function ( /* delegate */ ) {
    return Array.prototype.join.apply(this.toArray(), arguments);
};

proto.toString = function ( /* delegate */ ) {
    return Array.prototype.toString.apply(this.toArray(), arguments);
};

proto.toLocaleString = function ( /* delegate */ ) {
    return Array.prototype.toLocaleString.apply(this.toArray(), arguments);
};

proto.reverse_iterator = function ( ) {
    throw new NotImplementedError(undefined, "reverse_iterator");
};

proto.reverse = function ( ) {
    var r = new this.constructor();
    for ( var it=this.reverse_iterator();  !it.isTail();  it=it.next() ) {
        r.push(it.value());
    }
    return r;
};

proto.concat = function ( /* variable arguments */ ) {
    var list = new this.constructor();
    arguments[-1] = this;
    for ( var i=-1;  i < arguments.length;  i++ ) {
        var e = arguments[i];
        if ( e instanceof List ) {
            e.forEach(function(it){
                list.push(it)
            });
        }
        else if ( e instanceof Array ) {
            for ( var j=0;  j < e.length;  j++ ) list.push(e[j])
        }
        else {
            list.push(e);
        }
    }
    return list;
};

proto.foldr = function ( f, s ) {
    for ( var it=this.reverse_iterator();  !it.isTail();  it=it.next() ) {
        try {
            s = f(it.value(), s);
        }
        catch ( e ) {
            if ( e instanceof DiscontinueException ) {
                return e.args[e.args.length-1];
            }
            else if ( e instanceof IgnoreException ) {
                // Do nothing.
            }
            else if ( e instanceof ReturnListException ) {
                s = e.args[e.args.length-1];
            }
            else {
                throw e;
            }
        }
    }
    return s;
};

proto.foldr1 = function ( f ) {
    var it = this.reverse_iterator();
    if ( it.isTail() ) return undefined;
    var s = it.value();
    it = it.next();
    for ( ;  !it.isTail();  it=it.next() ) {
        try {
            s = f(it.value(), s);
        }
        catch ( e ) {
            if ( e instanceof DiscontinueException ) {
                return e.args[e.args.length-1];
            }
            else if ( e instanceof IgnoreException ) {
                // Do nothing.
            }
            else if ( e instanceof ReturnListException ) {
                s = e.args[e.args.length-1];
            }
            else {
                throw e;
            }
        }
    }
    return s;
};


// Re-define Array.prototype.concat
var original_concat = Array.prototype.concat;
Array.prototype.concat = function ( /* variable argumentes */ ) {
    for ( var i=0;  i < arguments.length;  i++ ) {
        var v = arguments[i];
        if ( v instanceof List ) arguments[i] = v.toArray();
    }
    return original_concat.apply(this, arguments);
};




            return {
                $Collection: Collection, $List: List
            };
        }();
    }
}
}
}.call(null) ) {
    this.data.functional.Collection = $Collection;
    this.data.functional.List = $List;
}
}).call(null);

(function(){
    if ( !this.data || (typeof this.data != 'object' && typeof this.data != 'function') ) this.data = new Object();
    if ( !this.data.error || (typeof this.data.error != 'object' && typeof this.data.error != 'function') ) this.data.error = new Object();
    if ( this.data.error.NotSupportedError === undefined ) this.data.error.NotSupportedError = undefined;
with ( function(){
with ( data.error ) {

        return function () {
            var VERSION = '0.1.1';
            var NAMESPACE;
            
NAMESPACE = 'data.error';


var NotSupportedError = newErrorClass(
    NAMESPACE + ".NotSupportedError",
    function ( message, method ) {
        this.method = method;
    }
);

var proto = NotSupportedError.prototype;

proto.message = "an optional method is not supported.";

proto.toString = function ( ) {
    if ( this.hasOwnProperty("message") || !this.methd ) {
        return Error.prototype.toString.call(this);
    }
    else {
        var e = new NotSupportedError();
        for ( var i in this ) e[i] = this[i];
        e.message = "an optional method `" + this.method + "' is not supported";
        return e.toString();
    }
};



            return {
                $NotSupportedError: NotSupportedError
            };
        }();
    }
}.call(null) ) {
    this.data.error.NotSupportedError = $NotSupportedError;
}
}).call(null);

(function(){
    if ( !this.data || (typeof this.data != 'object' && typeof this.data != 'function') ) this.data = new Object();
    if ( !this.data.error || (typeof this.data.error != 'object' && typeof this.data.error != 'function') ) this.data.error = new Object();
    if ( !this.data || (typeof this.data != 'object' && typeof this.data != 'function') ) this.data = new Object();
    if ( !this.data.iterator || (typeof this.data.iterator != 'object' && typeof this.data.iterator != 'function') ) this.data.iterator = new Object();
    if ( this.data.iterator.Iterator === undefined ) this.data.iterator.Iterator = undefined;
    if ( this.data.iterator.compare === undefined ) this.data.iterator.compare = undefined;
    if ( this.data.iterator.distance === undefined ) this.data.iterator.distance = undefined;
    if ( this.data.iterator.NoSuchElementError === undefined ) this.data.iterator.NoSuchElementError = undefined;
    if ( this.data.iterator.IllegalStateError === undefined ) this.data.iterator.IllegalStateError = undefined;
with ( function(){
with ( data.iterator ) {
with ( data.error ) {

        return function () {
            var VERSION = '0.1.0';
            var NAMESPACE;
            


NAMESPACE = 'data.iterator';


function Iterator ( ) {
    // This is a kind of abstract class.
    // Sub-classes should implement appropreate methods.
}

var proto = Iterator.prototype;

+function(){  // closure
    var obj_name = "[object " + NAMESPACE + ".Iterator]";
    proto.toString = function ( ) {
        return obj_name;
    };
}();

// Returns a copy of this iterator.
// The default implementation makes and returns a shallow-copy of this iterator.
proto.copy = function ( ) {
    var copy = new this.constructor();
    for ( var i in this ) {
        if ( this.hasOwnProperty(i) ) copy[i] = this[i];
    }
    return copy;
};

// Returns true if this iterator points to the head of a list,
// false othersise.
// The default implementation merely throws NotSupportedError.
// Sub-classes should implement their own version of this method.
proto.isHead = function ( ) {
    throw new NotSupportedError(undefined, "isHead");
};

// Returns true if this iterator points to the head of a list,
// false othersise.
// The default implementation merely throws NotImplementedError.
// Sub-classes must implement their own version of this method.
proto.isTail = function ( ) {
    throw new NotImplementedError("`isTail' method is not implemented. Any " + Iterator.prototype.toString() + " must implement a proper version of it.", "isTail");
};

// Returns the value of the element which is just after the position 
// this iterator points to.
// The default implementation merely throws NotImplementedError.
// Sub-classes must implement their own version of this method, 
// which may throws NoSuchElementError.
proto.value = function ( ) {
    throw new NotImplementedError("`value' method is not implemented. Any " + Iterator.prototype.toString() + " must implement a proper version of it.", "value");
};

// Assign the argument to the element which is just after the position 
// this iterator points to, then returns the new value of the element, 
// which can be defferent from the argument.
// The default implementation merely throws NotSupportedError.
proto.assign = function ( v ) {
    throw new NotSupportedError(undefined, "assign");
};

// Returns the iterator that points to the next position to the one 
// which this iterator points to.
// The default implementation merely throws NotImplementedError.
// Sub-classes must implement their own version of this method, 
// which may throws NoSuchElementError.
proto.next = function ( ) {
    throw new NotImplementedError("`next' method is not implemented. Any " + Iterator.prototype.toString() + " must implement a proper version of it.", "next");
};

// Returns the iterator that points to the previous position to the one 
// which this iterator points to.
// The default implementation merely throws NotSupportedError.
proto.previous = function ( ) {
    throw new NotSupportedError(undefined, "previous");
};

// Returns 0 if both this iterator and the argument points to the same position,
// -1 if the position this iterator points to precedes the one of the argument,
// 1 if the position this iterator points to succedes the one of the argument,
// throws IllegalStateError otherwise.
// The default implementation is based on `equals', `next' and `isTail' methods.
proto.compareTo = function ( r ) {
    if ( !(r instanceof Iterator) ) throw new TypeError("`" + r + "' is not Iterator object.");
    var l = this;
    if ( l.equals(r) ) return 0;
    while ( !l.isTail() ) {
        l = l.next();
        if ( l.equals(r) ) return -1;
    }
    l = this;
    while ( !r.isTail() ) {
        r = r.next();
        if ( r.equals(l) ) return 1
    }
    throw new IllegalStateError("Two iterators points to defferent data-sets from each other.");
};

// Returns true if both this iterator and the argument points to the same position,
// false otherwise.
// The default implementation is based on `compareTo' method.
proto.equals = function ( another ) {
    if ( !(another instanceof Iterator) ) return false;
    this.compareTo(another) == 0;
};

// Returns the distance of this iterator and the argument,
// or undefined if the iterators seem to point to defferent sets.
// A negative return value means the arguments precedes this iterator
// and the absolute value of it represents the distance of them.
// The default implementation is based on `next', `equals' and `isTail' method.
proto.distance = function ( another ) {
    for ( var i=0, l=this, r=another;  ;  i++, l=l.next() ) {
        if ( l.equals(r) ) return i;
        if ( l.isTail() ) break;
    }
    for ( var i=-1, l=another.next(), r=this;  ;  i--, l=l.next() ) {
        if ( l.equals(r) ) return i;
        if ( l.isTail() ) break;
    }
    return undefined;
};



function compare ( it1, it2 ) {
    return it1.compareTo(it2);
}

function distance ( it1, it2 ) {
    return it1.distance(it2);
}



var NoSuchElementError = newErrorClass(NAMESPACE + "NoSuchElementError");
NoSuchElementError.prototype.message = "no such element";

var IllegalStateError = newErrorClass(NAMESPACE + "IllegalStateError");



            return {
                $Iterator: Iterator, $compare: compare, $distance: distance, $NoSuchElementError: NoSuchElementError, $IllegalStateError: IllegalStateError
            };
        }();
    }
}
}.call(null) ) {
    this.data.iterator.Iterator = $Iterator;
    this.data.iterator.compare = $compare;
    this.data.iterator.distance = $distance;
    this.data.iterator.NoSuchElementError = $NoSuchElementError;
    this.data.iterator.IllegalStateError = $IllegalStateError;
}
}).call(null);

(function(){
    if ( !this.data || (typeof this.data != 'object' && typeof this.data != 'function') ) this.data = new Object();
    if ( !this.data.iterator || (typeof this.data.iterator != 'object' && typeof this.data.iterator != 'function') ) this.data.iterator = new Object();
    if ( !this.data || (typeof this.data != 'object' && typeof this.data != 'function') ) this.data = new Object();
    if ( !this.data.functional || (typeof this.data.functional != 'object' && typeof this.data.functional != 'function') ) this.data.functional = new Object();
with ( function(){
with ( data.functional ) {
with ( data.iterator ) {

        return function () {
            var VERSION = '0.0.1';
            var NAMESPACE;
            



var proto = Array.prototype;

for ( var i in List.prototype ) {
    if ( !proto.hasOwnProperty(i) ) proto[i] = List.prototype[i];
}

proto.add = proto.push;

proto.isEmpty = function ( ) {
    return this.length == 0;
};

proto.empty = function ( ) {
    this.length = 0;
};

proto.size = function ( ) {
    return this.length;
};

proto.copy = function ( ) {
    var a = [];
    for ( var i=0;  i < this.length;  i++ ) a.push(this[i]);
    return a;
};

proto.equals = function ( a ) {
    if ( !(a instanceof Array)   ) return false;
    if ( a.length != this.length ) return false;
    for ( var i=0, j=0;  i < this.length;  i++, j++ ) {
        if ( this[i] !== a[j] ) return false;
    }
    return true;
};

proto.head = function ( ) {
    return this[0];
};

proto.tail = function ( ) {
    return this[this.length-1];
}

proto.toArray = proto.copy;

proto.iterator = function ( n ) {
    return new Iterator(this, n);
};

proto.reverse_iterator = function ( n ) {
    return new ReverseIterator(this, n);
};



function Iterator ( a, n ) {
    n = Math.floor(n);
    if ( !n ) n = 0;
    if      ( n < -a.length ) n = 0;
    else if ( n < 0         ) n = n + a.length;
    else if ( n >  a.length ) n = a.length;
    this._arr = a;
    this._pos = n;
}

var proto = Iterator.prototype = new data.iterator.Iterator();
proto.constructor = Iterator;

proto.copy = function ( ) {
    return new this.constructor(this._arr, this._pos);
};

proto.isHead = function ( ) {
    return this._pos <= 0;
};

proto.isTail = function ( ) {
    return this._pos >= this._arr.length;
};

proto.value = function ( ) {
    if ( this._pos < 0 ) this._pos = 0;
    return this._arr[Math.floor(this._pos)];
};

proto.assign = function ( v ) {
    if ( this.isTail() ) throw new IllegalStateError("can't assign at the tail of list");
    if ( this._pos < 0 ) this._pos = 0;
    return this._arr[Math.floor(this._pos)] = v;
};

proto.next = function ( ) {
    if ( this.isTail() ) throw new NoSuchElement("no next element");
    if ( this._pos < 0 ) this._pos = 0;
    return new this.constructor(this._arr, this._pos+1);
};

proto.previous = function ( ) {
    if ( this.isHead()                ) throw new NoSuchElement("no previous element");
    if ( this._pos > this._arr.length ) this._pos = this._arr.length;
    return new this.constructor(this._arr, this._pos-1);
};

proto.compareTo = function ( another ) {
    if ( !(another instanceof this.constructor) ) throw new TypeError("Array-iterators cannot be compared to values of the other types.");
    if ( this._arr != another._arr      ) throw new IllegalStateException("Two iterators belong to different arrays.");
    var l = this._pos;
    var r = another._pos;
    return l < r  ?  -1  :
           l > r  ?   1  :  0;
};

proto.equals = function ( another ) {
    if ( this.constructor != another.constructor ) return false;
    if ( this._arr != another._arr ) return false;
    return this._pos == another._pos;
};

proto.distance = function ( another ) {
    if ( this.constructor != another.constructor ) return undefined;
    if ( this._arr != another._arr ) return undefined;
    return another._pos - this._pos;
};


function ReverseIterator ( a, n ) {
    Iterator.apply(this, arguments);
}

var proto = ReverseIterator.prototype = new data.iterator.Iterator();

for ( var i in Iterator.prototype ) {
    if ( typeof Iterator.prototype[i] == "function"  &&  Iterator.prototype.hasOwnProperty(i) ) {
        proto[i] = Iterator.prototype[i];
    }
}

proto.constructor = ReverseIterator;

proto.value = function ( ) {
    if ( this._pos < 0 ) this._pos = 0;
    return this._arr[this._arr.length-1-Math.floor(this._pos)];
};

proto.assign = function ( v ) {
    if ( this.isTail() ) throw new IllegalStateError("can't assign at the tail of list");
    if ( this._pos < 0 ) this._pos = 0;
    return this._arr[this._arr.length-1-Math.floor(this._pos)] = v;
};



            return {
                
            };
        }();
    }
}
}.call(null) ) {
}
}).call(null);

