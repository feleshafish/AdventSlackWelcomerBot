import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
});


    app.event('member_joined_channel', async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome to my humble abode <@${event.user}>!`)
        }
    })

    app.message(/^(fish|:fish:|:fish_cake:|:tropical_fish:).*/, async ({ context, say }) => {

        await say (`fish? :drool: WHERE`)

    })

    app.command('/sealadvice', async ({ command, ack, say }) => {
        
        await ack();

        await say(`arr ar arrr arr! :seal::goog:`);
    })

    export default { fetch: receiver.fetch };