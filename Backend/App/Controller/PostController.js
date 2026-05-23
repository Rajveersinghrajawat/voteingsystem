const { CommentModel } = require("../Model/Comment");
const { PostModel } = require("../Model/Post");
const { VoteModel } = require("../Model/Vote");
const { getIO } = require("../Socket/socket");

let PostCreate = async (req, res) => {
    try {

        const io = getIO();

        const { Title, Description, User, Status } = req.body;

        const InsertData = { Title, Description, User, Status };

        let data = await PostModel.create(InsertData);

        if (!data) {
            return res.status(404).json({
                _status: false,
                _massage: "Post Not Created"
            })
        }

        let PopulatePost = await PostModel.findById(
            data._id
        ).populate('User');

        io.emit(
            'newPost',
            PopulatePost
        );

        res.status(201).json({
            _status: true,
            _massage: "Post Created Successfully",
            _data: data
        })
    }
    catch (error) {
        console.log(error);

        res.status(500).json({
            _status: false,
            _message: "Internal Server Error",
            error: error.message
        });
    }
}

let PostView = async (req, res) => {

    try {

        const posts = await PostModel
            .find()
            .populate('User')
            .sort({ createdAt: -1 });

        if (!posts) {

            return res.status(404).json({
                _status: false,
                _message: 'No Posts Found'
            });

        }

        return res.status(200).json({
            _status: true,
            _message: 'All Posts',
            _data: posts
        });

    }

    catch (error) {

        console.log(error);

        return res.status(500).json({
            _status: false,
            _message: 'Internal Server Error'
        });

    }

}

let Commentcreate = async (req, res) => {
    try {

        const io = getIO();

        let { Title, massage, User } = req.body;

        let InsertData = { Title, massage, User };

        let Data = await CommentModel.create(InsertData);

        if (!Data) {
            return res.status(404).json({
                _status: false,
                _massage: "Comment is not enter"
            })
        }

        let PopulateComment = await CommentModel

            .findById(Data._id)

            .populate('User')
            .populate('Title');

        io.emit('newComment', PopulateComment);

        res.status(201).json({
            _status: true,
            _massage: "Comment Insert",
            _data: Data
        })

    }

    catch (error) {
        console.log(error);

        res.status(500).json({
            _status: false,
            _massage: "Internal Problem"
        })
    }
}

let CommentView = async (req, res) => {

    try {

        let Data = await CommentModel.find()

            .populate('User', 'UserName Email')
            .populate('Title', 'Title Description')

            .sort({ createdAt: -1 })

        if (!Data || Data.length === 0) {

            return res.status(404).json({

                _status: false,
                _massage: "No Comments Found"

            })

        }



        res.status(200).json({

            _status: true,
            _massage: "Comment View Success",

            _data: Data

        })

    }

    catch (error) {

        console.log(error)

        res.status(500).json({

            _status: false,
            _massage: "Internal Error"

        })

    }

}

let Votepost = async (req, res) => {

    try {

        const { Title } = req.body;

        const User = req.user.CheckEmail._id;

        if (!Title) {
            return res.status(400).json({
                _status: false,
                _message: "Post Id Required"
            });

        }

        // CHECK VOTE

        const ExistingVote = await VoteModel.findOne({Title,User});

        // UNLIKE

        if (ExistingVote) {
            await VoteModel.findByIdAndDelete(ExistingVote._id);

            const TotalLikes = await VoteModel.countDocuments({Title, VoteType: 'Like' });

            const io = getIO();

            io.emit('voteUpdate', {

                postId: Title,

                userId: User,

                liked: false,

                likes: TotalLikes

            });

            return res.status(200).json({
                _status: true,
                _message: 'Post Unliked',
                liked: false,
                likes: TotalLikes,
                postId: Title,
                userId: User
            });

        }

      
        // LIKE
        const NewVote = await VoteModel.create({Title,User,VoteType: 'Like'});

        // TOTAL LIKES
  
        const TotalLikes = await VoteModel.countDocuments({Title,VoteType: 'Like' });

  
        // SOCKET EMIT
      
        const io = getIO();

        io.emit('voteUpdate', {

            postId: Title,

            userId: User,

            liked: true,

            likes: TotalLikes

        });

        return res.status(201).json({
            _status: true,
            _message: 'Post Liked',
            liked: true,
            likes: TotalLikes,
            postId: Title,
            userId: User,
            vote: NewVote
        });

    }

    catch (error) {
        return res.status(500).json({
            _status: false,
            _message: 'Internal Server Error'
        });
    }

};

let VoteView = async (req, res) => {

    try {

        const votes = await VoteModel.find().populate('User', 'UserName').populate('Title', 'Title').sort({ createdAt: -1 });

        return res.status(200).json({
            _status: true,
            _message: "Vote View Success",
            _data: votes
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            _status: false,
            _message: "Internal Error"
        });
    }

}


module.exports = { PostCreate, PostView, Commentcreate, CommentView, Votepost, VoteView };