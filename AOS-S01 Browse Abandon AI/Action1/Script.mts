' Launch Google Chrome
BrowserExecutable =  "Chrome.exe"
SystemUtil.Run BrowserExecutable,"","","",3

Set AppContext=Browser("CreationTime:=0")

AppContext.Navigate "https://www.advantageonlineshopping.com/"
AppContext.Maximize
AIUtil.SetContext AppContext

' Test Flow
AIUtil.FindTextBlock("SPEAKERS").Click
' Using RegEx to make it more robust, handle iOS and Android
AIUtil.FindTextBlock(AIRegex("Bose Soundlink Bluetooth.*")).Click
AIUtil("button", "ADD TO CART").Click
AIUtil.FindTextBlock("Ndvantage DEMO").Click

' Validation
AIUtil.FindTextBlock("Ndvantage DEMO").CheckExists True

' Close Browser
Browser("creationtime:=0").Close