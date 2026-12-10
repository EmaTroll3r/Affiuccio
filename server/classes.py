import os
# from pickle import load
from json import load
# from flask import jsonify


class Card:
    def __init__(self, card):
        self.card = card
        self.playable = True

    def __str__(self):
        return str(self.card)
    
    def __repr__(self):
        return self.__str__()

        
    def play(self):
        if(self.playable):
            self.playable = False
            return True
        else:
            return False
        
class Deck:

    def __init__(self, maxCards, ishand=False):
        self.maxCards = maxCards
        if ishand:
            self.cards = []
        else:
            self.cards = [Card(i) for i in range(1, maxCards)]
        self.shuffle()

    def shuffle(self):
        import random
        random.shuffle(self.cards)

    def draw(self):
        if self.cards:
            return self.cards.pop()
        else:
            return None
        
    def watchNextCards(self,n= 1,mode = 'n'):
        if len(self.cards) >= n and n > 0:
            if(mode == 'n'):
                return [card.card for card in self.cards[-n:][::-1]]        #inverte l'ordine
            elif(mode == 'card'):
                return [card for card in self.cards[-n:][::-1]]             #inverte l'ordine
        return None
    

    def addCard(self, card):
        if len(self.cards) < self.maxCards:
            self.cards.append(card)
            return True
        return False

    def to_dict(self):
        #return {'cards': [card.card for card in self.cards]}
        return [card.card for card in self.cards]

    def __str__(self):
        return str([card.card for card in self.cards])  # Return a list of card numbers

    def __len__(self):
        return len(self.cards)
    
    def createCopy(self):
        new_deck = Deck(self.maxCards)
        new_deck.cards = self.cards.copy()
        return new_deck
    
    def copy_from(self, deck):
        self.cards = deck.cards.copy()
        return deck
    
    def removeCard(self, card):
        if isinstance(card, Card):
            card = card.card

        for c in self.cards:
            if c.card == card:
                self.cards.remove(c)
                return c
        return None
    
    def getLowestCard(self):
        if self.cards:
            return min(self.cards, key=lambda c: c.card)
        return None
    

class Pile(Deck):
    def __init__(self):
        super().__init__(1000)
        self.cards = []

    def addCard(self, card):
        self.cards.append(card)
        return True
    
    def clear(self):
        self.cards = []

    def shuffle_into_deck(self, deck, shuffle=True):
        for card in self.cards:
            deck.addCard(card)
        self.clear()
        if shuffle:
            deck.shuffle()
    

class Party:

    def __init__(self, partyID, decks, gameEndpoint,variables={}):
        self.id = partyID
        self.decks = decks
        self.players = []
        self.gameEndpoint = gameEndpoint
        self.turn = 0
        self.last_mtype = 0
        self.homeLink = None
        self.status = "Lobby"
        self.variables = variables
        self.settings = {}
        if os.path.exists('server/static/' + gameEndpoint + '/limits.json'):
            with open('server/static/' + gameEndpoint + '/limits.json', 'r') as f:
                self.settings.update(load(f))   
        if os.path.exists('server/static/' + gameEndpoint + '/settings.json'):
            with open('server/static/' + gameEndpoint + '/settings.json', 'r') as f:
                self.settings.update(load(f))   

    
    def __init__(self, partyID,gameEndpoint,variables={}):
        self.id = partyID
        self.players = []
        self.decks = {}
        self.gameEndpoint = gameEndpoint
        self.turn = 0
        self.last_mtype = 0
        self.homeLink = None
        self.status = "Lobby"
        self.variables = variables
        self.settings = {}
        if os.path.exists('server/static/' + gameEndpoint + '/limits.json'):
            with open('server/static/' + gameEndpoint + '/limits.json', 'r') as f:
                self.settings.update(load(f))   
        if os.path.exists('server/static/' + gameEndpoint + '/settings.json'):
            with open('server/static/' + gameEndpoint + '/settings.json', 'r') as f:
                self.settings.update(load(f))   


    def convert_identifiers(self, identifier, collection):

        """
        identifier: int o str
        collection: il dizionario (self.decks, self.hands, ecc.)
        """

        if isinstance(identifier, int):
            if identifier >= len(collection) or identifier < 0:
                return None            
            return list(collection.keys())[identifier]
        
        elif isinstance(identifier, str):
            if identifier not in collection:
                return None
            
            return identifier
        else:
            return None

    @staticmethod
    def create_party(gameEndpoint,test=False):
        from random import Random
        from global_vars import partyManager

        if(test):
            partyID = 1
            while partyManager.get_party(partyID) is not None:
                partyID += 1
        else:
            partyID = Random().randint(1000, 9999)
            while partyManager.get_party(partyID) is not None:
                partyID = Random().randint(1000, 9999)

        partyManager.add_party(partyID,gameEndpoint)
        return partyID

    def __str__(self):
        return str(self.id) + " " + str(self.players)
    
    def pickCard(self,deckName=0):

        deckName = self.convert_identifiers(deckName, self.decks)
        
        if deckName not in self.decks:
            return None
        
        return self.decks[deckName].draw()
        
    
    def raw_draw(self,mtype,handName=0,deckName=0):

        deckName = self.convert_identifiers(deckName, self.decks)
        handName = self.convert_identifiers(handName, self.get_player(mtype).hands)

        card = self.pickCard(deckName)
        if self.get_player(mtype).hands[handName].addCard(card) == True:
            return card
        return None
    

    def draw(self,mtype,handName=0,deckName=0):
       

        deckName = self.convert_identifiers(deckName, self.decks)
        handName = self.convert_identifiers(handName, self.get_player(mtype).hands)

        if mtype > len(self.players) or mtype <= 0:
            return -2
        
        if isinstance(handName, int):
            if handName >= len(self.get_player(mtype).hands) or handName < 0:
                return -3
        else:
            if handName not in self.get_player(mtype).hands:
                return -3
            
        if isinstance(deckName, int):
            if deckName >= len(self.decks) or deckName < 0:
                return -4
        else:
            if deckName not in self.decks:
                return -4

        card = self.raw_draw(mtype,handName,deckName)
        if card == None:
            return -1
        return card.card

    def to_dict(self):
        return {
            'partyID': self.id,
            'players': [str(player) for player in self.players],
            'status': self.status,
            #'deck': str(self.deck)  # Converti l'oggetto Deck in una stringa
        }
    
    def add_deck(self,deck,name):
        self.decks[name] = deck

    def join(self, player):
        
        self.players.append(player)
        
        self.last_mtype += 1
        #print("\n\n\n Last mtype",self.last_mtype,"\n\n\n")
        #print("\n\n\n\nJoined",self.last_mtype,"\n\n\n\n")
        #player.mtype = len(self.players)
        player.mtype = self.last_mtype
        """
        from flask_socketio import emit,join_room
        join_room(self.id)
        emit('player-joined', {'player': player}, room=str(self.id))
        """
        return player.mtype

    def get_player(self,mtype):
        try:
            return self.players[mtype-1]
        except:
            return None

    def remove_player(self,mtype):
        self.players.pop(mtype-1)
        if self.turn == mtype-1:
            self.changeTurn()
        return len(self.players)

    def changeTurn(self,newTurn=-1,forbittenPlayers=[],needToPlay=True):
        if newTurn == -1:
            tempTurn = (self.turn + 1) % len(self.players)
            if tempTurn in forbittenPlayers:
                return -3
            if needToPlay:
                self.turn = tempTurn
            return tempTurn
        else:
            if newTurn > len(self.players):
                return -1                       #No player with that mtype
            if newTurn <= 0:    
                return -2                       #newTurn is not a valid
            if newTurn in forbittenPlayers:
                return -3                       #Can't pass turn to a forbitten player
            
            if needToPlay:
                self.turn = newTurn
            return newTurn
    
    @staticmethod
    def verboseErrors(code_error,type):
        if type == 'turn':
            if code_error == -1:
                return {"status": 5, "message": "No player with that mtype"}
            elif code_error == -2:
                return {"status": 6, "message": "newTurn is not a valid"}
            elif code_error == -3:
                return {"status": 7, "message": "Can't pass turn to a forbitten player"}
            elif code_error > 0:
                return {"status": 0, "message": "Success"}
            else:
                return {"status": 8, "message": "Generic error"}
            
    def setVariable(self,variable, value):
        self.variables[variable] = value

    def getVariable(self,variable):
        return self.variables.get(variable, None)
    
    def end(self):
        self.status = 'End'

class PartyManager:

    def __init__(self):
        self.parties = {}
        self.players = {}

    def add_party(self, partyID,gameEndpoint):
        self.parties[partyID] = Party(partyID,gameEndpoint)
        return self.parties[partyID]
    
    def remove_party(self, partyID):
        if partyID in self.parties:
            if self.parties[partyID].status == "Blocked":
                return False
            else:
                players_copy = self.parties[partyID].players.copy()
                for player in players_copy:
                    del self.players[player.get_id()]
                del self.parties[partyID]
                return True
            

    def get_party(self, partyID):
        try:
            return self.parties[partyID]
        except KeyError:
            return None

    def get_parties(self):
        return {partyID: party.to_dict() for partyID, party in self.parties.items()}
    
    def get_new_player_id(self):
        i = 1
        while i in self.players:
            i += 1
        return i
    
    def add_player(self, player):
        self.players[player.get_id()] = player

    def get_player(self,playerID):
        return self.players[playerID]
    

class Player:
    def __init__(self, name, party, maxHandCardDict):
        from global_vars import partyManager
        self.id = partyManager.get_new_player_id()
        self.mtype = 0
        self.name = name
        self.hands = {key: Deck(value,True) for key, value in maxHandCardDict.items()}
        self.party = party
        self.points = 0
        self.components = {}
        self.active_level = 4
        partyManager.add_player(self)
        
    def is_active(self):
        return self.active_level > 0

    def get_id(self):
        return self.id

    def __str__(self):
        return self.name + " - " + str(self.hands)

    def to_dict(self):
        return {
            'playerID': self.id,
            'name': self.name,
            'mtype': self.mtype,
            'points': self.points,
            'hands': {key: str(deck) for key, deck in self.hands.items()},
            'party': self.party.to_dict() if self.party else None,
            'components': self.components if self.components else None
        }

    def play(self, card_id, handName=0):

        handName = self.party.convert_identifiers(handName, self.hands)

        for card in self.hands[handName].cards:
            if card.card == card_id:
                self.hands[handName].cards.remove(card)
                return True
        return False
    
    def can_play(self,card_id,handName=0):
        
        handName = self.party.convert_identifiers(handName, self.hands)

        for card in self.hands[handName].cards:
            if card.card == card_id:
                return True
        return False

"""
from flask_socketio import Namespace, emit

class PartyNamespace(Namespace):
    def on_join(self, data):
        print("\n\n\nJoinedssssssssssss","\n\n\n\n")     
        partyID = data['partyID']
        playerID = data['playerID']   

        print("\n\n\nJoined",partyID,"\n\n\n\n")
        emit('player-joined', {'playerID': playerID, 'partyID': partyID, 'mtype': data['mtype']})

    def on_rejoin(self, data):
        emit('rejoined', {'partyID':data['partyID']})

    def on_message(self,message, data):
        emit(message, data, broadcast=True)
"""

    

    