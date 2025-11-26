function throttle(callback, delay = 500) {
    let shouldWait = false;
    let waitingArgs = null;
    let timeoutFn = () => {
            if(!waitingArgs) {
                shouldWait = false;
            } else {
                callback(...waitingArgs)
                waitingArgs = null;
                setTimeout(timeoutFn , delay)
            }
        };
    return (...args) => {
        if(shouldWait) {
            waitingArgs = args
            return;
        }
        callback(...args);
        shouldWait = true;
        setTimeout(timeoutFn, delay)
    }
}
