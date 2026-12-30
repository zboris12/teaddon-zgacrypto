/** @type {te} https://www.tablacus.com/te_reference_jp.html */
let te = null;
/** @type {api} https://www.tablacus.com/api_reference_jp.html */
let api = null;
/** @type {DialogOptions} */
let args = null;

/**
 * @param {boolean=} la Do apply language or not
 * @return {Promise<boolean>} Language applied or not
 */
async function initTE(la){
	if (!window.chrome) {
		throw new Error("We do not support old OS.");
	}
	te = await parent.chrome.webview.hostObjects.te;
	api = await te.WindowsAPI;
	args = await te.Arguments;

	if (la) {
		/** @type {LangApply} */
		let l = new LangApply();
		return await l.apply();
	} else {
		return false;
	}
}

function delamp(s) {
	s = s.replace(/&amp;/ig, "&");
	return /;/.test(s) ? s : s.replace(/&/ig, "");
}
let LangApply = function(){
	/** @private @type {Promise<Object>|null} */
	this.lang = null;
};
/**
 * @public
 * @param {Document=} doc
 * @return {Promise<boolean>}
 */
LangApply.prototype.apply = async function(doc){
	this.lang = await args.MainWindow.Lang;
	if (!this.lang) {
		return false;
	}
	if (!doc) {
		doc = document;
	}

	let s, h = 0;
	await this.applyTags(doc.getElementsByTagName("label"));
	await this.applyTags(doc.getElementsByTagName("li"));
	await this.applyTags(doc.getElementsByTagName("a"));
	await this.applyTags(doc.getElementsByTagName("button"));
	let o = doc.getElementsByTagName("input");
	if (o) {
		await this.applyTags(o);
		for (let i = o.length; i--;) {
			let el = o[i];
			if (!h && el.type.toLowerCase() == "text") {
				h = el.offsetHeight;
			}
			if (s = el.placeholder) {
				el.placeholder = (await this.getText(s)).replace(/\(&\w\)|&/, "");
			}
			if (el.type.toLowerCase() == "button") {
				if (s = el.value) {
					el.value = (await this.getText(s)).replace(/\(&\w\)|&/, "");
				}
			}
		}
	}
	await this.applyTags(doc.getElementsByTagName("img"));
	o = doc.getElementsByTagName("select");
	if (o) {
		for (let i = o.length; i--;) {
			let el = o[i];
			if (/translate/i.test(el.className)) {
				el.title = delamp(await this.getText(el.title));
				for (let j = el.length; i--;) {
					el[j].text = (await this.getText(el[j].text)).replace(/^\n/, "").replace(/\n$/, "");
				}
			}
		}
	}
	doc.title = await this.getText(doc.title);
	return true;
};
/**
 * @private
 * @param {string} s
 * @param {boolean=} alt
 * @return {Promise<string>}
 */
LangApply.prototype.getText = async function(s, alt){
	if (alt) {
		s = s.replace(/&amp;/g, "&");
	}
	/** @type {string} */
	let ret = await this.lang[s.toLowerCase()];
	if (ret) {
		return ret;
	} else {
		return s;
	}
}
/**
 * @private
 * @param {HTMLElement} el
 */
LangApply.prototype.applyTag = async function(el){
	let s, cn;
	if (s = el.title) {
		el.title = (await this.getText(s)).replace(/\(&\w\)|&/, "");
	}
	if (s = el.getAttribute("alt")) {
		if (el.tagName.toLowerCase() == "label") {
			if (s = await this.getText(s, true)) {
				if (cn = el.childNodes) {
					for (let j = cn.length; j--;) {
						const tn = cn[j].tagName;
						if (tn) {
							if (tn.toLowerCase() == "input") {
								continue;
							}
						} else if (s) {
							cn[j].data = s.replace(/\(&\w\)|&/, "");
							s = "";
							continue;
						}
						el.removeChild(cn[j]);
					}
				}
				el.removeAttribute("alt");
				return;
			}
		}
	}
	if (cn = el.childNodes) {
		for (let j = cn.length; j--;) {
			if (!cn[j].tagName) {
				cn[j].data = (await this.getText(cn[j].data, true)).replace(/&amp;|&/ig, "");
			}
		}
	}
};
/**
 * @private
 * @param {HTMLCollectionOf<HTMLElement>} eles
 */
LangApply.prototype.applyTags = async function(eles){
	for (let i = eles.length; i--;) {
		await this.applyTag(eles[i]);
	}
}
