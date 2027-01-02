/** Chrome's page translation moves text into its own <font> tags. React then
 * fails to find a text it wants to remove or insert before, and the whole
 * page goes white. With this, such a step is skipped or done at the end
 * instead. Runs before React, in the document's <head>. */
export const DOM_GUARD_SCRIPT = `(function(){var p=Node.prototype,r=p.removeChild,i=p.insertBefore;
p.removeChild=function(c){return c&&c.parentNode!==this?c:r.apply(this,arguments)};
p.insertBefore=function(n,b){return b&&b.parentNode!==this?i.call(this,n,null):i.apply(this,arguments)};})();`;
