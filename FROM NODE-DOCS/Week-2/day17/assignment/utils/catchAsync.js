export const catchAsync = (fs) => {
    return (req, res, next) => {
        fs(req, res, next).catch(next)
    }
}