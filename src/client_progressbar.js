/** @type {number} */
let hdloop = 0;
/** @type {boolean} */
let executing = false;
/** @type {boolean} */
let closed = false;

/** @type {ProgressUiController} */
const uiController = {
  /**
   * @param {number} cntText
   * @param {number} ratio
   * @param {string} headerMsg
   * @param {string=} closeMsg
   */
  updateHeader: function (hdStep, hdSize, headerMsg, closeMsg) {
    if(hdSize > 1){
      document.getElementById("tdHdCnt").innerHTML = hdStep + "/" + hdSize;
      document.getElementById("divHdPrgs").style.width = Math.floor(document.getElementById("tdprgs").clientWidth * hdStep / hdSize) + "px";
    }
    document.getElementById("tdHeader").innerHTML = headerMsg;
    
    if(closeMsg){
      stopLoop();
      document.getElementById("btnCancel").value = closeMsg;
    }
  },
  /**
   * @param {string} mainMsg
   * @param {number} ratio
   */
  updateStep: function (mainMsg, ratio) {
    document.getElementById("tdMain").innerHTML = mainMsg;
    if (ratio !== -1) {
      document.getElementById("tdCount").innerHTML = Math.floor(100 * ratio) + "%";
      document.getElementById("divPrgs").style.width = Math.floor(document.getElementById("tdprgs").clientWidth * ratio) + "px";
    }
  },
  /**
   * @param {string} mainMsg
   */
  appendResult: function (msg) {
    document.getElementById("taResult").value += msg + "\n";
  }
};

function stopLoop() {
  if (hdloop) {
    clearInterval(hdloop);
    hdloop = 0;
  }
}

async function closeDialog() {
  if (closed) return;
  closed = true;
  stopLoop();
  await args.dlgfuncs.close();
}

window.addEventListener("load", async function () {
	setTimeout(async function(){
	try {
		await initTE(true);

		document.getElementById("btnCancel").addEventListener("click", closeDialog);

	} catch (ex) {
		prompt("error",ex.stack);
	}
	},1000);
	return;

  /** @type {number} */
  const hdSize = await args.hdSize;
  /** @type {boolean} */
  const showResult = await args.showResult;

  if (hdSize > 1) {
    document.getElementById("trHeader").style.display = "";
    document.getElementById("trHdPrgs").style.display = "";
  }
  document.getElementById("trMain").style.display = "";
  document.getElementById("trPrgs").style.display = "";
  if (showResult) {
    document.getElementById("trResult").style.display = "";
    document.getElementById("taResult").value = "";
  }

  await args.onReady(uiController);

  hdloop = setInterval(async function () {
    if (executing || closed) return;
    executing = true;
    try {
      await args.onStep();
    } catch (ex) {
      alert(ex.stack || ex.message);
      await closeDialog();
    } finally {
      executing = false;
    }
  }, 10);
});
