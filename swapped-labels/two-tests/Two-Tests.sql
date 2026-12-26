-- Two tests, six suspects | Circuit Quest by BlackRaven AI LLC
-- SQLite 3. One read-only query. All data is synthetic.
-- Try: sqlite3 -header -column :memory: < Two-Tests.sql
-- First try dial IN (511). Why do Falcon and Robin keep two possible pairs?
-- Then try (511, 255), (255, 512), and (768, 1023).
-- Challenge: include ('none', '1234') in swaps. What breaks?
-- Host guide and notebook: https://github.com/blackravenai/circuit-quest-breadboard-lab/tree/main/swapped-labels/two-tests

WITH
-- Each character is a displayed command. 1 means 20%, 0 means idle.
logs(team, dial, test_on, screen) AS (VALUES
    ('Kite',  511, 1, '1001'),
    ('Kite',  768, 1, '1111'),
    ('Kite', 1023, 0, '0000'),
    ('Kite',  255, 1, '1000'),
    ('Kite',  512, 1, '1011'),
    ('Kite',  256, 1, '1001'),
    ('Falcon',  511, 1, '1100'),
    ('Falcon',  768, 1, '1111'),
    ('Falcon', 1023, 0, '0000'),
    ('Falcon',  255, 1, '0100'),
    ('Falcon',  512, 1, '1110'),
    ('Falcon',  256, 1, '1100'),
    ('Robin',  511, 1, '1100'),
    ('Robin',  768, 1, '1111'),
    ('Robin', 1023, 0, '0000'),
    ('Robin',  255, 1, '1000'),
    ('Robin',  512, 1, '1101'),
    ('Robin',  256, 1, '1100'),
    ('Kestrel',  511, 1, '0101'),
    ('Kestrel',  768, 1, '1111'),
    ('Kestrel', 1023, 0, '0000'),
    ('Kestrel',  255, 1, '0001'),
    ('Kestrel',  512, 1, '0111'),
    ('Kestrel',  256, 1, '0101'),
    ('Raven',  511, 1, '1010'),
    ('Raven',  768, 1, '1111'),
    ('Raven', 1023, 0, '0000'),
    ('Raven',  255, 1, '1000'),
    ('Raven',  512, 1, '1110'),
    ('Raven',  256, 1, '1010'),
    ('Swift',  511, 1, '0110'),
    ('Swift',  768, 1, '1111'),
    ('Swift', 1023, 0, '0000'),
    ('Swift',  255, 1, '0010'),
    ('Swift',  512, 1, '1110'),
    ('Swift',  256, 1, '0110')
),
-- Each possible display order maps screen positions to actual channels.
swaps(pair, wiring) AS (VALUES
    ('1-2', '2134'), ('1-3', '3214'), ('1-4', '4231'),
    ('2-3', '1324'), ('2-4', '1432'), ('3-4', '1243')
),
positions(pos) AS (VALUES (1), (2), (3), (4)),
-- Change only the list below. Other recorded values are 256, 512,
-- 768 and 1023. TEST is off for 1023, on for the other five.
probes AS (
    SELECT team, screen, test_on * (1 + CAST(dial / 256 AS INTEGER)) AS active
    FROM logs
    WHERE dial IN (511, 255)
),
comparisons AS (
    SELECT team, pair, pos,
           CAST(substr(screen, pos, 1) AS INTEGER) AS observed,
           CASE WHEN CAST(substr(wiring, pos, 1) AS INTEGER) <= active
                THEN 1 ELSE 0 END AS predicted
    FROM probes CROSS JOIN swaps CROSS JOIN positions
)
-- A swap survives only if every selected display position matches.
SELECT team, pair
FROM comparisons
GROUP BY team, pair
HAVING SUM(ABS(observed - predicted)) = 0
ORDER BY team, pair;
