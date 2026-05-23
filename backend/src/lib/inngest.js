import { Inngest } from 'inngest'
import { Connect2DB } from './db.js'
import User from '../model/User.js'
import { deleteUserStream, upsertUserStream } from './stream.js'

// Create a client to send and receive events
export const inngest = new Inngest({ id: "talent-iq", isDev: true })

const syncUser = inngest.createFunction(
    { id: 'sync-user-from-clerk', triggers: { event: 'clerk/user.created' } },
    async ({ event }) => {
        await Connect2DB();
        const { id, email_addresses, first_name, last_name, image_url } = event.data
        const newUser = {
            clerkId: id,
            email: email_addresses[0]?.email_address,
            profileImage: image_url,
            name: `${first_name || ""} ${last_name || ""}`
        }
        await User.create(newUser)

        // Streams
        await upsertUserStream({
            id: newUser.clerkId.toString(),
            name: newUser.name,
            image: newUser.profileImage
        })
    }
)
const deleteUserFromDb = inngest.createFunction(
    { id: 'delete-user-from-db', triggers: { event: 'clerk/user.deleted' } },
    async ({ event }) => {
        await Connect2DB();
        const { id } = event.data
        await User.deleteOne({ clerkId: id })
        await deleteUserStream(id.toString())
    }
)
export const functions = [syncUser, deleteUserFromDb]