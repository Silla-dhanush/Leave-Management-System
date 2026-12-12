const managerControlller = async (req, res) => {
    try {

        const { status } = req.body;

        if (!['APPROVED', 'REJECTED'].includes(status)) {
            return res.status(400).json({
                message: "Invalid Status"
            })
        }

        const leave = await Leave.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        )

        if(!leave){
            return res.status(404).json({
                message : "Invalid leave request"
            })
        }

        return res.status(200).json({
            success : true,
            data : leave
        })
    } catch (err) {

        return res.status(404).json({
            message : "Invalid leave request"
        })
    }
}