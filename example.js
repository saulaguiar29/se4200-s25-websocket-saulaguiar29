Example Messages
from a client to a server
{
    "action": "playerMoved",
    "username": "dj",
    "newPosition": {
        "top": -5,
        "left": 400
    }
}
{
    "action": "playCard",
    "card" : {
        "suite": "diamonds",
        "num": "king"
    }
}


from a server to a client


{
    "action": "dealCards",
    "cards": [
        {
            "suite": "diamonds",
            "num"; "king"
        }
    ]
}

{
    "action": "gameMapUpdate",
    "players": [
        {
            "username": "dj",
            "position": {
                "top": -5,
                "left": 400
            }
        },
        {
            "username" : "bryan",
            "position" : {
                "top":
                "left":
            }
        }
    ]
}