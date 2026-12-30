/** @const {string} */
var Addon_Id = "zgacrypto";

if(window.Addon == 1){
	$.importScript(BuildPath("addons", Addon_Id, "sync.js"));

}else if(!window.Addon){
//Config mode.
	importScript(BuildPath("addons", Addon_Id, "options.js"));
}
