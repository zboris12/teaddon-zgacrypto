/**
 * @abstract
 * @constructor
 * @implements {IProgessBar}
 */
ZgaCrypto.ProgessBar = function(){
	/** @protected @type {number} */
	this.hdStep = -1;
	/** @protected @type {number} */
	this.pos = 0;
	/** @protected @type {number} */
	this.pgSize = 0;

	/** @private @const {string} */
	this.htmpath = fso.BuildPath(ZgaCrypto.SRCDIR, "progressbar.html");
	/** @private @type {number} */
	this.hdSize = 0;
	/** @private @type {Date} */
	this.stdt = null;
	/** @private @type {number} */
	this.oldels = 0;
	/** @private @type {string} */
	this.oldelstr = "00:00";
	/** @private @type {boolean} */
	this.closed = false;
};

/**
 * @public
 * @param {number=} hdSize
 * @param {boolean=} showResult
 */
ZgaCrypto.ProgessBar.prototype.open = function(hdSize, showResult){
	this.hdSize = hdSize || 1;
	/** @type {ZgaCrypto.ProgessBar} */
	var _this = this;

	var closeDlg = function(){
		if(_this.closed) return;
		_this.closed = true;
		_this.dispose();
		dlg.Close();
	};

	/** @type {TablacusControl} */
	var dlg = ShowDialog(_this.htmpath, {
		MainWindow: window.MainWindow,
		Modal: true,
		width: 500,
		height: (this.hdSize > 1 ? 190 : 130) + (showResult ? 190 : 0),
		hdSize: this.hdSize,
		showResult: !!showResult,
		dlgFunctions: {
			ready: function(){
				_this.stdt = new Date();
			},
			step: function(){
				if(!_this.closed){
					_this.step();
				}
			},
			close: closeDlg,
		}
	});

	if(dlg){
		dlg.OnClose = closeDlg;
	}
};

/**
 * @protected
 * @return {boolean} process end or not
 */
ZgaCrypto.ProgessBar.prototype.hdStepForward = function(){
	if(this.closed){
		return true;
	}
	if(this.hdStep < this.hdSize){
		this.hdStep++;
	}

	if(this.hdStep < this.hdSize){
		/** @type {string} */
		var msg = this.prepareHdStep();
		this.ui.updateHeader(this.hdStep, this.hdSize, msg);
		return false;
	} else {
		this.ui.updateHeader(this.hdStep, this.hdSize, GetText("Done"), GetText("Close"));
		return true;
	}
};

/**
 * @protected
 * @param {number} offset
 * @param {string=} msg
 * @return {boolean} is it ok to continue?
 */
ZgaCrypto.ProgessBar.prototype.stepForward = function(offset, msg){
	if(this.closed){
		return false;
	}
	/** @type {string} */
	var mainMsg = this.getElapsedTime() + " " + (msg || "");
	/** @type {number} */
	var ratio = -1;
	if(this.pgSize){
		this.pos += offset;
		if(this.pos > this.pgSize){
			this.pos = this.pgSize;
		}
		ratio = this.pos / this.pgSize;
	}

	this.ui.updateStep(mainMsg, ratio);
	return true;
};

/**
 * @protected
 * @param {string} msg
 */
ZgaCrypto.ProgessBar.prototype.appendResult = function(msg){
	if(this.ui){
		this.ui.appendResult(msg);
	}
};

/**
 * @abstract
 * @protected
 * @return {string} header message
 */
ZgaCrypto.ProgessBar.prototype.prepareHdStep = function(){};
/**
 * @abstract
 * @protected
 */
ZgaCrypto.ProgessBar.prototype.step = function(){};
/**
 * @abstract
 * @protected
 */
ZgaCrypto.ProgessBar.prototype.dispose = function(){};
/**
 * @private
 * @return {string}
 */
ZgaCrypto.ProgessBar.prototype.getElapsedTime = function(){
	/** @type {number} */
	var est = Math.round((new Date() - this.stdt) / 1000);
	if(est > this.oldels){
		this.oldels = est;
		/** @type {number} */
		var sec = est % 60;
		est = (est - sec) / 60;
		/** @type {number} */
		var mnt = est % 60;
		est = (est - mnt) / 60;
		if(est > 0){
			this.oldelstr = est + ":";
		}else{
			this.oldelstr = "";
		}
		this.oldelstr += "0".concat(mnt).slice(-2) + ":";
		this.oldelstr += "0".concat(sec).slice(-2);
	}
	return this.oldelstr;
};
