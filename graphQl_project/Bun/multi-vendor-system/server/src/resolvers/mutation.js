import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'change_me';

export default {
registerSuperAdmin: async (_, { name, email, password }, { prisma }) => {
const hashed = await bcrypt.hash(password, 10);
const user = await prisma.user.create({ data: { name, email, password: hashed, role: 'SUPER_ADMIN' } });
const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET);
return token;
},


login: async (_, { email, password }, { prisma }) => {
const user = await prisma.user.findUnique({ where: { email } });
if (!user) throw new Error('Invalid credentials');
const valid = await bcrypt.compare(password, user.password);
if (!valid) throw new Error('Invalid credentials');
const token = jwt.sign({ id: user.id, role: user.role, orgId: user.orgId }, JWT_SECRET);
return token;
},


createOrganization: async (_, { name }, { user, prisma }) => {
if (!user || user.role !== 'SUPER_ADMIN') throw new Error('Not authorized');
return prisma.organization.create({ data: { name, createdBy: user.id } });
},


createOrgAdmin: async (_, { orgId, name, email, password }, { user, prisma }) => {
if (!user || (user.role !== 'SUPER_ADMIN' && user.role !== 'ORG_ADMIN')) throw new Error('Not authorized');
if (user.role === 'ORG_ADMIN' && user.orgId !== orgId) throw new Error('Forbidden');
const hashed = await bcrypt.hash(password, 10);
return prisma.user.create({ data: { name, email, password: hashed, role: 'ORG_ADMIN', orgId } });
},


createUser: async (_, { orgId, name, email, password }, { user, prisma, pubsub }) => {
if (!user || user.role !== 'ORG_ADMIN') throw new Error('Not authorized');
if (user.orgId !== orgId) throw new Error('Forbidden');
const hashed = await bcrypt.hash(password, 10);
const newUser = await prisma.user.create({ data: { name, email, password: hashed, role: 'USER', orgId, createdById: user.id } });
// publish subscription
pubsub.publish(`USER_CREATED_${orgId}`, { userCreated: newUser });
return newUser;
}
};