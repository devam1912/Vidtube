// requestHandler will be in another file of backend
const asyncHandler = (requestHandler) =>{
return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next )).catch((err) => next(err))
} 
}
export {asyncHandler}