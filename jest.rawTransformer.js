// Loads .xml/.xsd files as raw strings in tests, mirroring how webpack imports them.
module.exports = {
  process: (content) => ({
    code: `module.exports = ${JSON.stringify(content)}`,
  }),
}
