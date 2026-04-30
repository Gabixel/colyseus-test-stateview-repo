import { ArraySchema, schema, SchemaType } from "@colyseus/schema";

export const Card = schema({
	cardId: {
		type: "string",
	},
});
export type CardEntity = SchemaType<typeof Card>;

export const PlayingUser = schema({
	playerId: {
		type: "string",
	},

	pickingCard: {
		type: Card,
		view: true,
	},

	cardHand: {
		array: Card,
		default: new ArraySchema(),
		view: true,
	},
});
export type PlayingUserEntity = SchemaType<typeof PlayingUser>;

export const GameData = schema({
	publicCards: {
		array: Card,
		default: new ArraySchema(),
		// TODO
		// still in view, this might be a good strategy
		// for allow keeping the card in user's data
		// (while still being hidden because of a different tag group number)
		// (but it's bad for spectator cause we need to create a flow
		// just for assigning the cards also to them)
		view: true,
	},

	playingUsers: {
		array: PlayingUser,
		default: new ArraySchema(),
	},
});
export type GameDataEntity = SchemaType<typeof GameData>;

export const TestState = schema({
	gameData: {
		type: GameData,
		// default: new GameData(),
	},
});
export type TestStateEntity = SchemaType<typeof TestState>;
