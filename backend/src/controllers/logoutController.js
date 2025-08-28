const logoutController = {};

logoutController.logout = async (req, res) => {
  //limpiar las cookies, con esto, se borra el token
  res.clearCookie("AuthToken");

  return res.json({ message: "Session closed" });
};

export default logoutController;
