// 禁用浏览器返回

export const disableBrowserBack = (param) => {
    return (function () {
        history.pushState(null, null, document.URL);
        if (window.history && window.history.pushState) {
            window.onpopstate = function() {
              window.history.pushState('forward', null, '');
              window.history.forward(1);
            }
        }
        window.history.pushState('forward', null, '');
        window.history.forward(1);
    })()
};
