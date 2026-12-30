/** @const {Array<string>} */
var ALGORITHMS = ["AES-ECB","AES-CBC","AES-CFB","AES-OFB","AES-CTR","AES-GCM"];

/**
 * @param {string} aid
 * @return {AddonElement}
 */
function getElement(aid){
	/** @type {AddonElement} */
	var item = GetAddonElement(aid);
	if(!item.getAttribute("forgepath")){
		item.setAttribute("MenuExec", 1);
		item.setAttribute("Menu", "Context");
		item.setAttribute("MenuPos", 1);
		item.setAttribute("forgeurl", "https://cdn.jsdelivr.net/npm/node-forge@1.3.1/dist/forge.min.js");
		item.setAttribute("forgepath", BuildPath(te.Data.Installed, "addons", aid, "forge.min.js"));
		item.setAttribute("algorithm", 1);
		item.setAttribute("encext", "enc");
		item.setAttribute("decext", "-");
	}
	return item;
}
