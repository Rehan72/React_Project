export default {
me: async (_, __, { user, prisma }) => {
if (!user) return null;
return prisma.user.findUnique({ where: { id: user.id } });
},
organizations: async (_, __, { user, prisma }) => {
if (!user || user.role !== 'SUPER_ADMIN') throw new Error('Not authorized');
return prisma.organization.findMany();
},
usersByOrg: async (_, { orgId }, { user, prisma }) => {
if (!user) throw new Error('Not authorized');
if (user.role === 'ORG_ADMIN' && user.orgId !== orgId) throw new Error('Forbidden');
if (user.role === 'USER' && user.orgId !== orgId) throw new Error('Forbidden');
return prisma.user.findMany({ where: { orgId } });
}
};