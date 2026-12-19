/*--------------------------------------------------------------------------
  
  Allow to set custom colors to your messages event texts
  
  Usage:
  Describe
  
  Use it to set custom colors with the \C[#] command during your events texts.
  Replace what's after 0x with the color code you want. You can also add more
  colors than the base eight (SRPG count white as \C[0]).

  I dont know if there is a limit of colors you can add

  This plug in wouldn't be done without Sir Francis of the Filth,
  big thanks to his guidance, go check his plug-ins
  https://github.com/SirFrancisOfTheFilth/SirFrancisOfTheFilth
  
  
  Author:
  ChaosHound
  
  
  History:
  Published 19/12/2026
  
--------------------------------------------------------------------------*/

(function() {
	

	ControlVariable.Color._getColor= function(drawInfo) {
		var c = [0xffffff, 0x10efff, 0xefff00, 0x20ff40, 0xff5040, 0xff10ef, 0x7f7f8f, 0x0, 0x5e24b5];
		var count = c.length;
		var colorIndex = drawInfo.newColorObj.sig;
		
		if (colorIndex < 0 || colorIndex > count - 1) {
			return drawInfo.defaultColor;
		}
		
		return c[colorIndex];
	}
	

})();
