import User from '../auth/user.model.js';
import Politician from '../politician/politician.model.js';
import Proposal from '../proposal/proposal.model.js';
import Comment from '../comment/comment.model.js';
export const dashboard = async (req, res) => {
  const [users, politicians, proposals, pendingComments] = await Promise.all([
    User.count(), Politician.count(), Proposal.count(), Comment.count({ where: { moderated: false } })
  ]);
  res.json({ users, politicians, proposals, pendingComments });
};
