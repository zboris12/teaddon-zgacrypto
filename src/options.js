eval(await ReadTextFile(BuildPath("addons", Addon_Id, "props.js")));
/** @type {AddonElement} */
var item = getElement(Addon_Id);

/**
 * @param {string} pid
 * @param {string} tagnm
 * @param {function(Element):boolean} chkfn
 */
function removeElement(pid, tagnm, chkfn){
	/** @type {NodeList<!Element>} */
	var eles = document.getElementById(pid).getElementsByTagName(tagnm);
	/** @type {number} */
	var i = 0;
	while(i < eles.length){
		if(chkfn(eles[i])){
			eles[i].parentNode.removeChild(eles[i]);
			break;
		}
		i++;
	}
}

removeElement("panel7", "label", function(a_ele){
	return a_ele.innerText == "Name";
});
removeElement("panel7", "input", function(a_ele){
	return a_ele.name == "MenuName";
});
/** @type {ADOStream} */
var ado = OpenAdodbFromTextFile(BuildPath("addons", Addon_Id, "options.html"), "utf-8");
/** @type {string} */
var html = await ado.ReadText();
ado.Close();

/** @type {string} */
var opts = "";
ALGORITHMS.forEach(function(a_algo, a_idx){
	opts += '<option value="' + a_idx + '">' + a_algo + '</option>';
});
html = html.replace("{algorithms}", opts);
SetTabContents(0, "General", html);

/** @type {Element} */
var div = document.getElementById("zgaDsrt").nextElementSibling;
if(item.getAttribute("secrets")){
	/** @type {Element} */
	var btn = div.getElementsByTagName("input")[0];
	AddEventEx(btn, "click", function(){
		item.setAttribute("secrets", "");
		div.style.display = "none";
	});
}else{
	div.style.display = "none";
}
