module.exports = {
    response: (status, massage, data) => {
        if (data) {
            return {
                status: status,
                massage: massage,
                data: data,
            }
        } else {
            return {
                status: status,
                massage: massage,
            }
        }
    }
}