// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

//Use body parser to read GET data
const bodyParser= require('body-parser');
app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json())

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});


// your first API endpoint... 
app.get("/api/hello", function (req, res) {
  res.json({greeting: 'hello API'});
});

//Check if fed string is a date
app.get("/api/:date?", 
	(req, res) => {
		
		let date;
		
		//Check if date is empty, then test if date is in unix seconds, set date based on status
		if (!req.params.date){
			date = new Date();
		} else {
			if (/^\d+$/.test(req.params.date)){
				date = new Date(parseInt(req.params.date));
			} else {
				date = new Date(req.params.date);
			}
		}
		
		//See if date is valid
		if (date.toString() === "Invalid Date"){
			return res.json({error: "Invalid Date"})
		}
		
		//Respond with json object
		res.json(
			{
				unix: date.getTime(),
				utc: date.toUTCString()
			}
				);
	}
);

// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
