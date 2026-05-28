const { execSync } = require ('child_process');

function testSpaceX()
{
    const result = execSync('ping spacex.com',
        {
            encoding: 'utf-8'
        });
        console.log(result);
 }
 testSpaceX();