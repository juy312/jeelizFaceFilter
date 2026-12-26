
(function () {
    const originalGetContext =
        HTMLCanvasElement.prototype.getContext;

    HTMLCanvasElement.prototype.getContext =
        function (type, options) {
            if (
                type === "webgl" ||
                type === "webgl2" ||
                type === "experimental-webgl"
            ) {
                options = Object.assign({}, options, {
                    preserveDrawingBuffer: true
                });
            }

            return originalGetContext.call(
                this, type, options
            );
        };

    window.portalCapture = function () {
        const canvas =
            document.getElementById("jeeFaceFilterCanvas");

        if (!canvas || !canvas.width || !canvas.height) {
            return null;
        }

        try {
            return canvas.toDataURL("image/jpeg", 0.95);
        } catch (error) {
            console.error("Portal capture error:", error);
            return null;
        }
    };
})();
