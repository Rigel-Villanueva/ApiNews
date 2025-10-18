const { User } = require('../models/UserModel');
const { validationResult } = require('express-validator');

const get = (request, response) => {
  const { nombre, apellidos, nick } = request.query;
  const filters = {};

  if (nombre) {
    filters.nombre = nombre;
  }
  if (apellidos) {
    filters.apellidos = apellidos;
  }
  if (nick) {
    filters.nick = nick;
  }

  User.findAll({
    where: filters,
  })
    .then((entities) => {
      response.json(entities);
    })
    .catch((err) => {
      console.log(err);
      response.status(500).send('Error consultando los datos');
    });
};

const getById = (request, response) => {
  const id = request.params.id;
  User.findByPk(id)
    .then((entitie) => {
      if (entitie) {
        response.json(entitie);
      } else {
        response.status(404).send('Recurso no encontrado');
      }
    })
    .catch((err) => {
      response.status(500).send('Error al consultar el dato');
    });
};

const create = (request, response) => {
  // --- INICIO DE LA VALIDACIÓN ---
  const errors = validationResult(request);
  if (!errors.isEmpty()) {
    return response.status(422).json({ errors: errors.mapped() });
  }
  // --- FIN DE LA VALIDACIÓN ---

  User.create(request.body)
    .then((newEntitie) => {
      response.status(201).json(newEntitie);
    })
    .catch((err) => {
      response.status(500).send('Error al crear');
    });
};

const update = (request, response) => {
  // --- INICIO DE LA VALIDACIÓN ---
  const errors = validationResult(request);
  if (!errors.isEmpty()) {
    return response.status(422).json({ errors: errors.mapped() });
  }
  // --- FIN DE LA VALIDACIÓN ---

  const id = request.params.id;
  User.update(request.body, {
    where: {
      id: id,
    },
  })
    .then((numRowsUpdated) => {
      response.status(200).send(`${numRowsUpdated} registro actualizado`);
    })
    .catch((err) => {
      response.status(500).send('Error al actualizar');
    });
};

const destroy = (request, response) => {
  const id = request.params.id;
  User.destroy({
    where: {
      id: id,
    },
  })
    .then((numRowsDeleted) => {
      response.status(200).send(`${numRowsDeleted} registro eliminado`);
    })
    .catch((err) => {
      response.status(500).send('Error al eliminar');
    });
};

module.exports = {
  get,
  getById,
  create,
  update,
  destroy,
};