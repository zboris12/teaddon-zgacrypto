/** @const {string} */
var Addon_Id = "zgacrypto";

async function loadAddon() {
	var js = /** @type {string} */(await ReadTextFile(BuildPath("addons", Addon_Id, "props.js")));
	eval(js);
	/** @type {AddonElement} */
	var item = getElement(Addon_Id);
	await importScript(BuildPath("addons", Addon_Id, "main.js"));
	Sync.ZgaCrypto.init(Addon_Id, item, ALGORITHMS);
}
loadAddon();
