/**
 * Show payment detail section based on the selected payment method.
 * @param {'alipay'|'wechat'} type - The payment method to display.
 */
function showPayment(type) {
    var alipaySection = document.getElementById('alipay-section');
    var wechatSection = document.getElementById('wechat-section');

    // Toggle visibility
    if (type === 'alipay') {
        if (alipaySection.classList.contains('hidden')) {
            alipaySection.classList.remove('hidden');
            wechatSection.classList.add('hidden');
            alipaySection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            alipaySection.classList.add('hidden');
        }
    } else if (type === 'wechat') {
        if (wechatSection.classList.contains('hidden')) {
            wechatSection.classList.remove('hidden');
            alipaySection.classList.add('hidden');
            wechatSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            wechatSection.classList.add('hidden');
        }
    }
}

/**
 * Navigate to the supplement page (page 2).
 */
function goToSupplement() {
    window.location.href = 'supplement.html';
}

/**
 * Copy the Alipay account number to clipboard.
 */
function copyAccount() {
    var account = '18143465670';
    var btn = document.querySelector('.copy-account-btn');
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(account).then(function () {
            showAccountCopied(btn);
        }).catch(function () {
            showAccountCopied(btn);
        });
    } else {
        // Fallback
        var tempInput = document.createElement('input');
        tempInput.value = account;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showAccountCopied(btn);
    }
}

/**
 * Show "已复制" feedback on the account copy button.
 * @param {HTMLElement} btn - The copy button element.
 */
function showAccountCopied(btn) {
    if (!btn) return;
    var originalText = btn.textContent;
    btn.textContent = '已复制';
    btn.classList.add('copied');
    setTimeout(function () {
        btn.textContent = originalText;
        btn.classList.remove('copied');
    }, 2000);
}

/**
 * Copy mobile link text to clipboard and show success message.
 * @param {string} elementId - The ID of the textarea containing the mobile link.
 */
function copyMobileLink(elementId) {
    var textarea = document.getElementById(elementId);
    if (!textarea) return;
    var text = textarea.value;
    var successId = 'copy-success-' + elementId;

    hideAllCopySuccess();
    copyToClipboard(text, textarea, successId);
}

/**
 * Copy the taokouling text to clipboard and show a success message.
 * @param {string} elementId - The ID of the textarea containing the taokouling.
 */
function copyTaokouling(elementId) {
    var textarea = document.getElementById(elementId);
    if (!textarea) return;
    var text = textarea.value;
    var successId = 'copy-success-' + elementId.replace('taokouling-', '');

    hideAllCopySuccess();
    copyToClipboard(text, textarea, successId);
}

/**
 * Copy text to clipboard with modern API, fallback to execCommand.
 * @param {string} text - The text to copy.
 * @param {HTMLTextAreaElement} textarea - The source textarea for fallback.
 * @param {string} successId - The ID of the success message element.
 */
function copyToClipboard(text, textarea, successId) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
            showCopySuccess(successId);
        }).catch(function () {
            fallbackCopy(textarea, successId);
        });
    } else {
        fallbackCopy(textarea, successId);
    }
}

/**
 * Hide all copy success messages.
 */
function hideAllCopySuccess() {
    var allSuccess = document.querySelectorAll('.copy-success');
    allSuccess.forEach(function (el) {
        el.classList.add('hidden');
    });
}

/**
 * Fallback copy method using execCommand for older browsers.
 * @param {HTMLTextAreaElement} textarea - The textarea element.
 * @param {string} successId - The ID of the success message element.
 */
function fallbackCopy(textarea, successId) {
    textarea.style.position = 'static';
    textarea.style.opacity = '1';
    textarea.select();
    textarea.setSelectionRange(0, 99999);
    try {
        if (document.execCommand('copy')) {
            showCopySuccess(successId);
        }
    } catch (e) {
        // Copy failed silently
    }
    textarea.style.position = 'absolute';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
}

/**
 * Show the copy success message with auto-hide.
 * @param {string} successId - The ID of the success message element.
 */
function showCopySuccess(successId) {
    var successEl = document.getElementById(successId);
    if (!successEl) return;

    successEl.classList.remove('hidden');

    // Auto-hide after 5 seconds
    setTimeout(function () {
        successEl.classList.add('hidden');
    }, 5000);
}
