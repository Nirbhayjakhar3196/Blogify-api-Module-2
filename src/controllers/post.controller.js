exports.getAllPosts = (req,res) => {
    res.status(200).json({
        success : true,
        data : [],
        message: "All posts fetched"
    })
}

exports.getPostById = (req,res) =>{
    const {id} = req.params

    res.status(200).json({
        success : true,
        data :{
            id : id
        },
        message : `Posts ${id} fetched `
    });
};

exports.createPost = (req,res) => {
    const{title , content} = req.body;

    res.status(201).json({
        success : true,
        data :{
            title,
            content,
        },
        message : `Post created successfully`
    });
};