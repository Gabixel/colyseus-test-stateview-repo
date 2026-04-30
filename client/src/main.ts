import type TestRoom from "../../server/src/rooms/TestRoom";
import { ColyseusClient } from "./ColyseusClient";
import { Room, Callbacks as RoomCallbacks } from "@colyseus/sdk";

const appDom = document.getElementById("app")!;
const loadingParagraph = document.getElementById("loading")!;
const playerListDom = document.getElementById("player-list")!;
const cardsListDom = document.getElementById("cards-list")!;
const pickedCardDom = document.getElementById("picked-card")!;
const tableCardsDom = document.getElementById("table-cards")!;

const btn_assignUsers = document.getElementById("server-assign-users")!;
const btn_handCards = document.getElementById("server-hand-cards")!;
const btn_pickCards = document.getElementById("server-pick-cards")!;
const btn_quirkyStuff = document.getElementById("server-quirky-stuff")!;

let colyseusClient = new ColyseusClient();

type ClientRoom = Room<TestRoom>;

async function connect() {
	await colyseusClient.requestRoom();
	await colyseusClient.connectToLobby();

	console.log("connected to room!");

	let room: ClientRoom = colyseusClient.room;

	appDom.classList.remove("hidden");
	loadingParagraph.classList.add("hidden");

	const _ = RoomCallbacks.get(room);

	const ourId = room.sessionId;

	_.listen("gameData", (data) => {
		console.log("listening to room gameData", data);

		_.onAdd(data, "publicCards", (newCard) => {
			console.log("new card on table", newCard);

			if(newCard == null) {
				console.error(`card is ${typeof newCard}`)
				return;
			}

			let li = document.createElement("li");
			li.innerText = `card id ${newCard.cardId}`;
			li.id = `card-${newCard.cardId}`;

			tableCardsDom.appendChild(li);
		});
		// Not needed for demo
		// _.onRemove(data, "publicCards", (removingCard) => {
		// 	let cardListItem = document.getElementById(`card-${removingCard.cardId}`)!;
		// 	cardListItem.remove();
		// });

		_.onAdd(data, "playingUsers", (newUser) => {
			let li = document.createElement("li");
			li.innerText = newUser.playerId;
			li.id = `user-${newUser.playerId}`;

			// our user
			if (newUser.playerId === ourId) {
				li.innerText += ` (you)`;

				_.listen(newUser, "pickingCard", (card, _oldCard) => {
					if(card == null) {
						// console.error(`card is ${typeof newCard}`)
						pickedCardDom.innerText = "";
						return;
					}

					console.log("we picked card", card);

					pickedCardDom.innerText = `${card.cardId}`;
				});

				_.onAdd(newUser, "cardHand", (newCard) => {
					let li = document.createElement("li");
					li.innerText = `card id ${newCard.cardId}`;
					li.id = `card-${newCard.cardId}`;

					cardsListDom.appendChild(li);
				});
				_.onRemove(newUser, "cardHand", (removingCard) => {
					let cardListItem = document.getElementById(`card-${removingCard.cardId}`)!;

					cardListItem.remove();
				});
			}

			playerListDom.appendChild(li);
		});
	});

	btn_assignUsers.onclick = () => {
		room.send("create-users-schema");
	};
	btn_handCards.onclick = () => {
		room.send("assign-cards");
	};
	btn_pickCards.onclick = () => {
		room.send("pick-cards");
	};
	btn_quirkyStuff.onclick = () => {
		room.send("do-quirky-stuff");
	};
}

connect();
