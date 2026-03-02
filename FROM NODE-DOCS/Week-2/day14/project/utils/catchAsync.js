// Wrap Async Functions (Avoid try/catch everywhere) >>
export const catchAsync = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next) // async function always returns a Promise automatically.
    }

}

