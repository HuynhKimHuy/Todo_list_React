import Tasks from "../../models/tasks.js"

export const getTasks = async (req, res) => {
    try {
        // lấy tasks và trả vè tasks
        const result = await Tasks.aggregate([{
            $facet: {
                tasks: [{ $sort: { createdAt: -1 } }],
                activeCount: [{ $match: { status: "active" } }, { $count: "count" }],
                completeCount: [{ $match: { status: "complete" } }, { $count: "count" }]
            }
        }])
        const tasks = result[0].tasks
        const activeCount = result[0].activeCount[0]?.count || 0 
        const completeCount = result[0].completeCount[0]?.count || 0
        res.status(200).json({tasks,activeCount,completeCount})
        
    } catch (error) {
        console.error("lõi khi gọi getAlltasks", error)
        res.status(500).json({ message: "lỗi hệ thống" })
    }
}


export const createTasks = async (req, res) => {

    // controler tạo tasks
    try {
        const { title } = req.body
        const task = new Tasks({ title })

        const newTasks = await task.save()
        res.status(201).json(newTasks)

    } catch (error) {
        console.error("lõi khi gọi creatasks", error)
        res.status(500).json({ message: "lỗi hệ thống" })
    }


}

export const putTasks = async (req, res) => {
    try {
        const { title, status, completeAt } = req.body;
        const updateTasks = await Tasks.findByIdAndUpdate(req.params.id,
            {
                title,
                status,
                completeAt
            },
            { new: true }
        )
        if (!updateTasks) {
            return res.statsus(404).json({ message: "không thể cập nhập dữ liệu, updateTasks lỗi" })
        }
        res.status(200).json(updateTasks)
    } catch (error) {
        console.error("lõi khi gọi updateTasks", error)
        res.status(500).json({ message: "lỗi hệ thống" })
    }
}
export const deleteTasks = async (req, res) => {
    try {
        const deleteTasks = await Tasks.findByIdAndDelete(
            req.params.id
        )
        if (!deleteTasks) {
            return res.statsus(404).json({ message: "méo thấy gì để xóa" })
        }
        res.status(200).json({ message: "Deleted successfully", id: req.params.id });
    } catch (error) {
        console.error("lõi khi gọi deleteTasks", error)
        res.status(500).json({ message: "lỗi hệ thống" })
    }
}