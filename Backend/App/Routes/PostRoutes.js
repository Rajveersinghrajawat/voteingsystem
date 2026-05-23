let express = require('express');
const { PostCreate, PostView, Commentcreate, CommentView, Votepost, VoteView } = require('../Controller/PostController');
const { AuthMiddleware } = require('../middleware/AuthMiddleware');


let PostRoutes = express.Router();

PostRoutes.post('/create', PostCreate);

PostRoutes.get('/view', PostView);

PostRoutes.post('/comment', Commentcreate);

PostRoutes.get('/commentview', CommentView);

PostRoutes.post('/vote', AuthMiddleware ,Votepost);

PostRoutes.get('/voteview', VoteView);

module.exports = {PostRoutes};