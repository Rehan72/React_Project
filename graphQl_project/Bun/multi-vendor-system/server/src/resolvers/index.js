import Query from './query.js';
import Mutation from './mutation.js';

export default { Query, Mutation, Subscription: {
userCreated: {
subscribe: (_, { orgId }, { pubsub }) => pubsub.asyncIterator(`USER_CREATED_${orgId}`)
}
} };